import "../vendor/plain-agent-ui/paui-code-block.js";
import "../vendor/plain-agent-ui/paui-compact-tabs.js";
import "../vendor/plain-agent-ui/paui-empty-state.js";
import "../vendor/plain-agent-ui/paui-skeleton.js";
import "../vendor/plain-agent-ui/paui-tooltip.js";
import { createElement, type ReactNode, useEffect, useRef } from "react";
import type { StepRecord } from "../../src/workflow/record";

/** Measured tokens, as the run record stores them for a step. */
type Usage = NonNullable<StepRecord["usage"]>;

// The property each Affika element takes its data on.
const elementProperties = {
  "paui-step-list": "steps",
  "paui-approval-card": "request",
  "paui-trace-waterfall": "trace",
  "paui-code-block": "value",
};

/** An Affika element fed through its data property, with the host theme and one event handler. */
export function PlainAgentElement({
  name,
  value,
  attributes,
  onEvent,
  children,
}: {
  name: keyof typeof elementProperties;
  value: unknown;
  attributes?: {
    view?: "chart";
    metrics?: "provided";
    lang?: "en";
    "quiet-success"?: "";
    variant?: "inline";
    // React sets a custom element's own property where it has one: `wrap` is a boolean there.
    wrap?: true;
    label?: string;
  };
  onEvent?: {
    type: "span-toggle" | "paui-step-open" | "paui-approval-decision";
    handle: (event: Event) => void;
  };
  /** Host markup for the element's named slots. */
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !onEvent) return;
    element.addEventListener(onEvent.type, onEvent.handle);
    return () => element.removeEventListener(onEvent.type, onEvent.handle);
  }, [onEvent]);
  const initial = useRef("");
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const next = JSON.stringify([name, value]);
    if (initial.current === next) return;
    initial.current = next;
    Reflect.set(element, elementProperties[name], value);
  }, [name, value]);
  return createElement(name, { ref, ...attributes, theme: "host" }, children);
}

const compact = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

/** Tokens an agent or a whole run was billed for, e.g. `206K in (152K cached) · 1.3K out`. */
export function usageText(usage: Usage) {
  const cached =
    usage.cacheReadTokens > 0
      ? ` (${compact.format(usage.cacheReadTokens)} cached)`
      : "";
  return `${compact.format(usage.inputTokens)} in${cached} · ${compact.format(usage.outputTokens)} out`;
}

export function totalUsage(parts: readonly (Usage | undefined)[]) {
  const measured = parts.filter((part) => part !== undefined);
  if (measured.length === 0) return undefined;
  const sum = (pick: (usage: Usage) => number) =>
    measured.reduce((total, usage) => total + pick(usage), 0);
  return {
    inputTokens: sum((usage) => usage.inputTokens),
    outputTokens: sum((usage) => usage.outputTokens),
    cacheReadTokens: sum((usage) => usage.cacheReadTokens),
  };
}

export function formatRunTime(time: number) {
  return new Intl.DateTimeFormat("en-US", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  })
    .format(time)
    .replace(",", "");
}

/** Rounded to two units at most, the smaller kept even when zero: `44s`, `3m 0s`, `2h 1m`. */
export function elapsedText(milliseconds: number) {
  if (milliseconds < 1000) return "<1s";
  const seconds = Math.round(milliseconds / 1000);
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  const minutes = Math.round(seconds / 60);
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

/** An empty, still-collecting, or failed area, with the one action that helps. */
export function Empty({
  state,
  title,
  children,
  action,
}: {
  state?: "collecting" | "error";
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return createElement(
    "paui-empty-state",
    { state },
    <span key="title" slot="title">
      {title}
    </span>,
    children,
    action && (
      <span key="action" slot="action">
        {action}
      </span>
    ),
  );
}

/** Holds the place of content that is loading; the label is what a screen reader hears. */
export function Loading({
  label,
  lines = 2,
  rows,
}: {
  label: string;
  lines?: number;
  /** How many list rows will replace this, so what follows does not move when they arrive. */
  rows?: number;
}) {
  return (
    <div
      role="status"
      style={
        rows ? { minBlockSize: `calc(${rows} * var(--panel-row))` } : undefined
      }
    >
      <span className="sr-only">{label}</span>
      {createElement("paui-skeleton", { shape: "text", lines })}
    </div>
  );
}

/** Names an icon that carries meaning on its own, on hover and on focus. */
export function Tip({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return createElement("paui-tooltip", { label }, children);
}

/** Splits one screen into named views; the reader sees one at a time. */
export function Tabs<Id extends string>({
  label,
  tabs,
  selected,
  onSelect,
}: {
  label: string;
  tabs: readonly {
    id: Id;
    label: string;
    count?: number;
    disabled?: boolean;
  }[];
  selected: Id;
  onSelect: (id: Id) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const shape = JSON.stringify(tabs);
  useEffect(() => {
    if (!ref.current) return;
    Reflect.set(ref.current, "tabs", JSON.parse(shape));
    Reflect.set(ref.current, "selectedId", selected);
  }, [shape, selected]);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const select = (event: Event) => {
      const id = event instanceof CustomEvent ? event.detail?.id : undefined;
      const tab = tabs.find((item) => item.id === id);
      if (tab) onSelect(tab.id);
    };
    element.addEventListener("paui-select", select);
    return () => element.removeEventListener("paui-select", select);
  });
  return createElement("paui-compact-tabs", { ref, label });
}
