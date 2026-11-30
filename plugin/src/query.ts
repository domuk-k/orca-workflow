import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

/**
 * What one read currently has to show. `loading` is true only while there is nothing to show
 * yet: a reload keeps `data` on screen, and a failed reload keeps it with `failed` set.
 */
export type Query<T> = {
  data: T | undefined;
  failed: boolean;
  loading: boolean;
};

type Entry = {
  state: Query<unknown>;
  pending?: Promise<void>;
  listeners: Set<() => void>;
};

const empty: Query<never> = { data: undefined, failed: false, loading: true };

/** Same shape as the frame's visibility service; a missing one means always visible. */
export type Visibility = {
  visible(): boolean;
  subscribe(listener: () => void): () => void;
};

/** Replies kept by key, so a screen you return to shows what it showed before. */
export function createQueryCache(visibility?: Visibility) {
  const entries = new Map<string, Entry>();
  const entry = (key: string) => {
    let found = entries.get(key);
    if (!found) {
      found = { state: empty, listeners: new Set() };
      entries.set(key, found);
    }
    return found;
  };
  const publish = (target: Entry, state: Query<unknown>) => {
    target.state = state;
    for (const listener of target.listeners) listener();
  };
  const settle = (key: string, data: unknown) => {
    const target = entry(key);
    const { state } = target;
    // An identical reply keeps the object it replaces, so nothing that reads it re-renders.
    const same =
      state.data !== undefined &&
      JSON.stringify(state.data) === JSON.stringify(data);
    if (same && !state.failed && !state.loading) return;
    publish(target, {
      data: same ? state.data : data,
      failed: false,
      loading: false,
    });
  };
  const subscribe = (key: string, listener: () => void) => {
    const target = entry(key);
    target.listeners.add(listener);
    return () => {
      target.listeners.delete(listener);
    };
  };
  const fetchKey = <T>(key: string, load: () => Promise<T>): Promise<void> => {
    const target = entry(key);
    target.pending ??= load()
      .then(
        (data) => settle(key, data),
        () =>
          publish(target, {
            data: target.state.data,
            failed: true,
            loading: false,
          }),
      )
      .finally(() => {
        target.pending = undefined;
      });
    return target.pending;
  };
  return {
    snapshot<T>(key: string): Query<T> {
      return (entries.get(key)?.state ?? empty) as Query<T>;
    },
    subscribe,
    /** Starts the read unless one for this key is already under way. */
    fetch: fetchKey,
    /**
     * Keeps `key` read: once now unless `settled`, then again after `every` milliseconds for as
     * long as it returns a number. Nothing is read while the panel is hidden. Returns the stop.
     */
    watch<T>(
      key: string,
      load: () => Promise<T>,
      options: {
        settled?: (data: T) => boolean;
        every?: (data: T | undefined) => number | false;
      } = {},
    ): () => void {
      const visible = () => visibility?.visible() ?? true;
      const data = () => entries.get(key)?.state.data as T | undefined;
      let timer: ReturnType<typeof setTimeout> | undefined;
      let stopped = false;
      const read = () => {
        const current = data();
        if (current !== undefined && (options.settled?.(current) ?? false))
          return Promise.resolve();
        return fetchKey(key, load);
      };
      const schedule = () => {
        clearTimeout(timer);
        timer = undefined;
        if (stopped || !visible()) return;
        const delay = options.every?.(data()) ?? false;
        if (delay === false) return;
        timer = setTimeout(() => void read().then(schedule), delay);
      };
      const unsubscribe = subscribe(key, schedule);
      const unwatch = visibility?.subscribe(() => {
        if (visible()) void read().then(schedule);
        schedule();
      });
      if (visible()) void read().then(schedule);
      schedule();
      return () => {
        stopped = true;
        clearTimeout(timer);
        unsubscribe();
        unwatch?.();
      };
    },
    /** Stores a reply that arrived another way, such as the answer to starting a run. */
    set<T>(key: string, data: T) {
      settle(key, data);
    },
    /** Forgets every reply under `prefix`; what was read for another workspace must not show. */
    clear(prefix: string) {
      for (const [key, target] of entries) {
        if (!key.startsWith(prefix)) continue;
        if (target.listeners.size > 0) publish(target, empty);
        else entries.delete(key);
      }
    },
  };
}

export type QueryCache = ReturnType<typeof createQueryCache>;

const caches = new WeakMap<object, QueryCache>();

/** One cache per set of services, so every screen that talks to the same worker shares it. */
export function queryCache(owner: object): QueryCache {
  let cache = caches.get(owner);
  if (!cache) {
    cache = createQueryCache((owner as { visibility?: Visibility }).visibility);
    caches.set(owner, cache);
  }
  return cache;
}

/**
 * Reads `key` through the cache: shows what is cached at once, then reloads it. `settled` names
 * replies that can no longer change and are not reloaded; `every` asks for a repeat after that
 * many milliseconds for as long as it returns a number. A null key reads nothing.
 */
export function useQuery<T>(
  cache: QueryCache,
  key: string | null,
  load: () => Promise<T>,
  options: {
    settled?: (data: T) => boolean;
    every?: (data: T | undefined) => number | false;
  } = {},
): Query<T> & { refetch: () => Promise<void> } {
  const state = useSyncExternalStore(
    useCallback(
      (listener: () => void) =>
        key === null ? () => {} : cache.subscribe(key, listener),
      [cache, key],
    ),
    () => (key === null ? empty : cache.snapshot<T>(key)),
  );
  const latest = useRef({ load, options });
  latest.current = { load, options };
  const refetch = useCallback(
    () =>
      key === null
        ? Promise.resolve()
        : cache.fetch(key, () => latest.current.load()),
    [cache, key],
  );
  useEffect(() => {
    if (key === null) return;
    return cache.watch(key, () => latest.current.load(), {
      settled: (data) => latest.current.options.settled?.(data) ?? false,
      every: (data) => latest.current.options.every?.(data) ?? false,
    });
  }, [cache, key]);
  return { ...state, refetch };
}
