import { ChevronRight } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { elapsedText } from "./panel-parts";
import { openaiIcon } from "./provider-icons";
import type { OpenedPhases } from "./workflow-run-view";

type Span = {
  id: string;
  name: string;
  status: string;
  start: number;
  end?: number;
  icon?: string;
};
type Phase = Span & { entries: Span[] };

const duration = (ms: number) =>
  ms < 1000 ? Math.round(ms) + "ms" : elapsedText(ms);

function axis(length: number) {
  const step =
    [
      1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 15000, 30000,
      60000, 120000, 300000, 600000, 900000, 1800000, 3600000,
    ].find((s) => s >= length / 3) ?? Math.ceil(length / 3);
  const range = Math.max(length * 1.055, step);
  const ticks = [];
  for (let ms = 0; ms < range * 0.93; ms += step) {
    const label =
      ms === 0
        ? "0s"
        : ms % 3600000 === 0
          ? ms / 3600000 + "h"
          : ms % 60000 === 0
            ? ms / 60000 + "m"
            : duration(ms);
    ticks.push({ label, left: (ms / range) * 100 + "%" });
  }
  return { ticks, range };
}

export function Timeline({
  title,
  status,
  groups,
  opened,
  origin,
  running,
}: {
  title: string;
  status: string;
  groups: Phase[];
  opened: OpenedPhases;
  origin: number;
  running: boolean;
}) {
  const [now, setNow] = useState(Date.now);
  const [folded, setFolded] = useState(false);
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [running]);
  const last = Math.max(
    0,
    ...groups.flatMap((g) => g.entries.map((s) => s.end ?? s.start)),
    running ? now - origin : 0,
  );
  const { ticks, range } = axis(last);
  const row = (
    entry: Span,
    depth: number,
    expanded?: boolean,
    toggle?: () => void,
  ) => {
    const { name, start, end, icon, status } = entry;
    const width = (Math.max(0, (end ?? last) - start) / range) * 100;
    const time =
      end === undefined && !running
        ? "—"
        : duration(Math.max(0, (end ?? last) - start));
    const content = (
      <>
        {toggle && <ChevronRight size={12} aria-hidden="true" />}
        <span className="span-symbol">
          {icon ? (
            <img
              className={icon === openaiIcon ? "mono-mark" : undefined}
              width="12"
              height="12"
              alt=""
              src={icon}
            />
          ) : (
            <span />
          )}
        </span>
        <span>{name}</span>
      </>
    );
    const label = name + " · " + status + " · " + time;
    return (
      <div
        key={entry.id}
        className="span-row"
        data-depth={depth}
        data-step-id={depth === 2 ? entry.id : undefined}
        data-status={status}
      >
        {toggle ? (
          <button
            type="button"
            className="span-title"
            aria-label={label}
            aria-expanded={expanded}
            onClick={toggle}
          >
            {content}
          </button>
        ) : (
          <div className="span-title">
            {content}
            <span className="sr-only">{status}</span>
          </div>
        )}
        <div className="span-track">
          <span
            className="span-bar"
            style={{
              marginInlineStart: (start / range) * 100 + "%",
              width: width + "%",
            }}
          />
          <small>{time}</small>
        </div>
      </div>
    );
  };
  return (
    <div className="timeline">
      <div className="time-axis" aria-hidden="true">
        <span>Span</span>
        <div>
          {ticks.map(({ label, left }) => (
            <small key={left} style={{ left }}>
              {label}
            </small>
          ))}
        </div>
      </div>
      {row(
        { id: "root", name: title, status, start: 0, end: last },
        0,
        !folded,
        () => setFolded(!folded),
      )}
      {!folded &&
        groups.map((g) => {
          const expanded = opened.ids.includes(g.id);
          return (
            <Fragment key={g.id}>
              {row(g, 1, expanded, () => opened.toggle(g.id, !expanded))}
              {expanded && g.entries.map((s) => row(s, 2))}
            </Fragment>
          );
        })}
    </div>
  );
}
