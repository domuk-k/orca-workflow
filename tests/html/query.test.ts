import { expect, test } from "bun:test";
import { createQueryCache } from "../../plugin/src/query";

test("a cached read is shared, kept through reloads, and forgotten on request", async () => {
  const cache = createQueryCache();
  let calls = 0;
  let reply: () => Promise<{ steps: number[] }> = async () => ({ steps: [1] });
  const load = () => {
    calls++;
    return reply();
  };
  let published = 0;
  cache.subscribe("run:a", () => published++);

  expect(cache.snapshot("run:a")).toMatchObject({ loading: true });
  await Promise.all([cache.fetch("run:a", load), cache.fetch("run:a", load)]);
  expect(calls).toBe(1);
  const first = cache.snapshot<{ steps: number[] }>("run:a");
  expect(first).toEqual({
    data: { steps: [1] },
    failed: false,
    loading: false,
  });

  await cache.fetch("run:a", load);
  expect(cache.snapshot("run:a")).toBe(first);
  expect(published).toBe(1);

  reply = async () => {
    throw new Error("worker unavailable");
  };
  await cache.fetch("run:a", load);
  expect(cache.snapshot("run:a")).toEqual({
    data: first.data,
    failed: true,
    loading: false,
  });

  cache.set("definition:x", { cases: [] });
  cache.clear("definition:");
  expect(cache.snapshot("definition:x")).toMatchObject({ loading: true });
  expect(cache.snapshot("run:a").data).toBe(first.data);
});

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

test("a watched key repeats while asked to and stops once its reply is settled", async () => {
  const cache = createQueryCache();
  let calls = 0;
  const stop = cache.watch("run:a", async () => ({ done: ++calls >= 3 }), {
    settled: (data) => data.done,
    every: (data) => (data?.done ? false : 5),
  });
  await wait(80);
  expect(calls).toBe(3);
  stop();
});

test("a watched key is read nowhere while hidden and once when shown again", async () => {
  let shown = false;
  const listeners = new Set<() => void>();
  const cache = createQueryCache({
    visible: () => shown,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  });
  let calls = 0;
  const stop = cache.watch("k", async () => ++calls, { every: () => false });
  await wait(20);
  expect(calls).toBe(0);
  shown = true;
  for (const listener of listeners) listener();
  await wait(20);
  expect(calls).toBe(1);
  stop();
  expect(listeners.size).toBe(0);
});

test("a stopped watch reads nothing more", async () => {
  const cache = createQueryCache();
  let calls = 0;
  const stop = cache.watch("k", async () => ++calls, { every: () => 5 });
  await wait(30);
  stop();
  const seen = calls;
  await wait(30);
  expect(seen).toBeGreaterThan(1);
  expect(calls).toBe(seen);
});

test("a reply stored with set starts and ends repeats", async () => {
  const cache = createQueryCache();
  let calls = 0;
  cache.set("k", { running: false });
  const stop = cache.watch(
    "k",
    async () => {
      calls++;
      return { running: true };
    },
    {
      settled: (data) => !data.running,
      every: (data) => (data?.running ? 5 : false),
    },
  );
  await wait(30);
  expect(calls).toBe(0);
  cache.set("k", { running: true });
  await wait(30);
  expect(calls).toBeGreaterThan(1);
  cache.set("k", { running: false });
  await wait(10);
  const seen = calls;
  await wait(30);
  expect(calls).toBe(seen);
  stop();
});

test("repeats pause while the panel is hidden and resume when it is shown", async () => {
  let shown = true;
  const listeners = new Set<() => void>();
  const show = (next: boolean) => {
    shown = next;
    for (const listener of listeners) listener();
  };
  const cache = createQueryCache({
    visible: () => shown,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  });
  let calls = 0;
  const stop = cache.watch("k", async () => ++calls, { every: () => 5 });
  await wait(30);
  expect(calls).toBeGreaterThan(1);
  show(false);
  await wait(10);
  const hidden = calls;
  await wait(40);
  expect(calls).toBe(hidden);
  show(true);
  await wait(30);
  expect(calls).toBeGreaterThan(hidden + 1);
  stop();
});
