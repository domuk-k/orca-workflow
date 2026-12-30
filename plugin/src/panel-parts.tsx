import { type ReactNode, useId, useState } from "react";
import type { StepRecord } from "../../src/workflow/record";
import { Button } from "../vendor/shadcn/button";

/** Measured tokens, as the run record stores them for a step. */
type Usage = NonNullable<StepRecord["usage"]>;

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
  return (
    <div className="panel-empty" role={state === "error" ? "alert" : undefined}>
      <strong>{title}</strong>
      {children && <div className="muted">{children}</div>}
      {action}
    </div>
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
      <div
        aria-hidden="true"
        className="loading-lines"
        style={{ height: lines * 22 }}
      />
    </div>
  );
}

/** Adds a native hover label to an icon with its own accessible name. */
export function Tip({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <span className="status-icon" title={label}>
      {children}
    </span>
  );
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
  const enabled = tabs.filter((tab) => !tab.disabled);
  return (
    <div role="tablist" className="panel-tabs" aria-label={label}>
      {tabs.map(({ id, label: title, count, disabled }) => (
        <button
          type="button"
          role="tab"
          key={id}
          disabled={disabled}
          aria-selected={selected === id}
          tabIndex={selected === id ? 0 : -1}
          onClick={() => onSelect(id)}
          onKeyDown={(event) => {
            const i = enabled.findIndex((tab) => tab.id === id);
            const n = enabled.length;
            const next = (
              {
                ArrowRight: (i + 1) % n,
                ArrowLeft: (i + n - 1) % n,
                Home: 0,
                End: n - 1,
              } as Record<string, number>
            )[event.key];
            if (next === undefined) return;
            event.preventDefault();
            event.currentTarget.parentElement
              ?.querySelectorAll<HTMLButtonElement>("button:not([disabled])")
              [next]?.focus();
            const target = enabled[next];
            if (target) onSelect(target.id);
          }}
        >
          {title}
          {count !== undefined && <span> ({count})</span>}
        </button>
      ))}
    </div>
  );
}

const focusOnMount = (button: HTMLButtonElement | null) => button?.focus();

export function Confirmation({
  request,
  note,
  action,
  busy = false,
  onDecision,
}: {
  request: {
    title: string;
    description?: string;
    details?: { label: string; value: string }[];
    risk: string;
  };
  note?: string;
  action: string;
  busy?: boolean;
  onDecision: (approved: boolean) => void;
}) {
  const id = useId();
  const size = note ? "sm" : "xs";
  return (
    <section
      className="confirmation"
      aria-labelledby={id}
      aria-busy={busy}
      data-risk={request.risk}
      onKeyDown={(event) => {
        if (event.repeat || event.nativeEvent.isComposing || busy) return;
        if (
          event.key === "Escape" ||
          (event.key === "Enter" && (event.ctrlKey || event.metaKey))
        ) {
          event.preventDefault();
          event.stopPropagation();
          onDecision(event.key === "Enter");
        }
      }}
    >
      <h3 id={id}>{request.title}</h3>
      {request.description && <p>{request.description}</p>}
      {note && <p className="confirmation-note">{note}</p>}
      {!!request.details?.length && (
        <dl>
          {request.details.map(({ label, value }, i) => (
            <div key={label + i}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="panel-summary">
        <Button
          type="button"
          variant="outline"
          size={size}
          disabled={busy}
          ref={focusOnMount}
          onClick={() => onDecision(false)}
        >
          Cancel
        </Button>
        <Button
          type="button"
          size={size}
          variant={request.risk === "high" ? "destructive" : "default"}
          disabled={busy}
          onClick={() => onDecision(true)}
        >
          {action}
        </Button>
      </div>
    </section>
  );
}

export function FilePreview({
  filename,
  content,
  copyText,
}: {
  filename: string;
  content: string;
  copyText?: (text: string) => boolean;
}) {
  const [wrap, setWrap] = useState(true);
  const [copied, setCopied] = useState<boolean>();
  return (
    <div className="file-preview">
      <div className="panel-summary">
        {copyText && (
          <button
            className="panel-link"
            type="button"
            onClick={() => setCopied(copyText(content))}
          >
            Copy
          </button>
        )}
        <button
          type="button"
          className="panel-link"
          aria-pressed={wrap}
          onClick={() => setWrap(!wrap)}
        >
          Wrap lines
        </button>
        {copied !== undefined && (
          <span role="status">{copied ? "Copied" : "Could not copy."}</span>
        )}
      </div>
      <pre aria-label={filename} data-wrap={wrap} tabIndex={0}>
        {content}
      </pre>
    </div>
  );
}
