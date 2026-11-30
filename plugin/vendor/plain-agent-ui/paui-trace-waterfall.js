// Generated from src/affika-trace-waterfall.js. Run bun run build:distribution.
/**
 * .trace = { root, now?, startedAt?, title?, task?, locale?, range?, tickInterval?,
 * stats?, collapsedIds?, selectedId?, highlightedIds?, costBreakdown? }. Times are relative milliseconds except startedAt.
 * Spans retain their own cost; totalCost optionally supplies an observed inclusive total.
 * Span: { id, name, kind, status, start, end?, cost?, tokensIn?, tokensOut?, children?,
 * input?, output?, error?, detail?, icon?, slow?, tagSide?, totalCost? }.
 * Reassign trace for updates. Stable span IDs retain rows, focus and arrival animations.
 * Set .selectedId to a visible span ID or null. Assignments do not emit span-select.
 * focusSpan(id) focuses a visible span without selecting it and reports whether it received focus.
 * Set .highlightedIds independently of selection. view="chart" omits the card summary.
 * detail-mode="external" leaves details to the host through span-select.
 * metrics="provided" shows supplied metrics, including zero, and uses recorded timing only.
 * bar="inline" keeps names beside their time tracks, including in narrow containers.
 */
const TRACE_STYLE = `.ui-trwc {
	--ui-trwc-card: var(--paui-waterfall-surface, var(--_trwc-surface, light-dark(#ffffff, #1c1c1f)));
	--ui-trwc-raised: var(--_trwc-raised, var(--ui-trwc-card));
	--ui-trwc-strong: var(--paui-waterfall-ink, var(--_trwc-ink, light-dark(#000000, #ffffff)));
	--ui-trwc-ink: var(--paui-waterfall-ink, var(--_trwc-ink, light-dark(rgba(0, 0, 0, 0.88), rgba(255, 255, 255, 0.9))));
	--ui-trwc-text: var(--paui-waterfall-muted, var(--_trwc-muted, light-dark(rgba(0, 0, 0, 0.61), rgba(255, 255, 255, 0.62))));
	--ui-trwc-muted: var(--paui-waterfall-muted, var(--_trwc-muted, light-dark(rgba(0, 0, 0, 0.45), rgba(255, 255, 255, 0.45))));
	--ui-trwc-line: var(--paui-waterfall-border, var(--_trwc-border, light-dark(rgba(0, 0, 0, 0.06), rgba(255, 255, 255, 0.08))));
	--ui-trwc-grid: var(--paui-waterfall-grid, var(--paui-chart-grid, var(--_trwc-border, light-dark(rgba(0, 0, 0, 0.045), rgba(255, 255, 255, 0.05)))));
	--ui-trwc-guide: var(--paui-waterfall-grid, var(--paui-chart-grid, var(--_trwc-border, light-dark(rgba(0, 0, 0, 0.08), rgba(255, 255, 255, 0.1)))));
	--ui-trwc-hover: var(--_trwc-subtle, light-dark(rgba(0, 0, 0, 0.02), rgba(255, 255, 255, 0.025)));
	--ui-trwc-selected: var(--paui-waterfall-selection, var(--paui-chart-selection, var(--_trwc-running-soft, light-dark(rgba(0, 96, 226, 0.05), color-mix(in srgb, #4fb0fe 8%, transparent)))));
	--ui-trwc-fill: var(--_trwc-subtle, light-dark(rgba(0, 0, 0, 0.06), rgba(255, 255, 255, 0.08)));
	--ui-trwc-wash: var(--_trwc-subtle, light-dark(rgba(0, 0, 0, 0.025), rgba(255, 255, 255, 0.03)));
	--ui-trwc-accent: var(--_trwc-accent, light-dark(rgba(0, 96, 226, 0.765), #4fb0fe));
	--ui-trwc-now: var(--paui-waterfall-line, var(--paui-chart-line, var(--_trwc-accent, light-dark(rgba(0, 96, 226, 0.45), color-mix(in srgb, #4fb0fe 55%, transparent)))));
	--ui-trwc-zero: var(--paui-waterfall-line, var(--paui-chart-line, var(--_trwc-strong-border, light-dark(rgba(0,0,0,.1),rgba(255,255,255,.12)))));
	--ui-trwc-highlight: var(--paui-waterfall-highlight, var(--ui-trwc-accent));
	--ui-trwc-agent-bg: var(--_trwc-subtle, light-dark(rgba(0, 0, 0, 0.045), rgba(255, 255, 255, 0.07)));
	--ui-trwc-agent-edge: var(--_trwc-border, light-dark(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.14)));
	--ui-trwc-agent-ink: var(--_trwc-ink, light-dark(rgba(0, 0, 0, 0.61), rgba(255, 255, 255, 0.7)));
	--ui-trwc-agent-mark: var(--_trwc-muted, light-dark(rgba(0, 0, 0, 0.3), rgba(255, 255, 255, 0.4)));
	--ui-trwc-llm-bg: var(--_trwc-running-soft, light-dark(color-mix(in srgb, #a651f0 10%, transparent), color-mix(in srgb, #b98af0 16%, transparent)));
	--ui-trwc-llm-edge: var(--_trwc-border, light-dark(color-mix(in srgb, #a651f0 30%, transparent), color-mix(in srgb, #b98af0 38%, transparent)));
	--ui-trwc-llm-ink: var(--_trwc-ink, light-dark(#8a35d6, #d1b3f5));
	--ui-trwc-llm-mark: var(--_trwc-accent, light-dark(color-mix(in srgb, #a651f0 72%, transparent), color-mix(in srgb, #b98af0 80%, transparent)));
	--ui-trwc-tool-bg: var(--_trwc-running-soft, light-dark(color-mix(in srgb, #14b3f0 8.5%, transparent), color-mix(in srgb, #5cc6ee 13%, transparent)));
	--ui-trwc-tool-edge: var(--_trwc-border, light-dark(color-mix(in srgb, #14b3f0 28%, transparent), color-mix(in srgb, #5cc6ee 34%, transparent)));
	--ui-trwc-tool-ink: var(--_trwc-ink, light-dark(#08658c, #5cc6ee));
	--ui-trwc-tool-mark: var(--_trwc-running, light-dark(color-mix(in srgb, #14b3f0 62%, transparent), color-mix(in srgb, #5cc6ee 75%, transparent)));
	--ui-trwc-error-bg: var(--_trwc-danger-soft, light-dark(#f52b0018, #ff35232b));
	--ui-trwc-error-edge: light-dark(color-mix(in srgb, #f04438 34%, transparent), color-mix(in srgb, #ff6b5f 40%, transparent));
	--ui-trwc-error-ink: var(--_trwc-danger, light-dark(#d72400da, #ff8a7a));
	--ui-trwc-error-mark: light-dark(color-mix(in srgb, #f04438 62%, transparent), color-mix(in srgb, #ff6b5f 75%, transparent));
	--ui-trwc-brand-bg: var(--_trwc-running-soft, light-dark(#008ff519, #0077ff3a));
	--ui-trwc-brand-fg: var(--_trwc-running, light-dark(#006dcbf2, #70b8ff));
	--ui-trwc-ok-bg: var(--_trwc-success-soft, light-dark(#00a43319, #00f04a1f));
	--ui-trwc-ok-fg: var(--_trwc-success, light-dark(#007d2ee0, #5fc88a));
	--ui-trwc-slow-bg: var(--_trwc-warn-soft, light-dark(#ff9c0029, #fb6a0025));
	--ui-trwc-slow-fg: var(--_trwc-warn, light-dark(#b25e00, #ffb35c));
	--ui-trwc-focus: var(--paui-waterfall-focus, var(--_trwc-focus, light-dark(rgba(0, 96, 226, 0.7), rgba(77, 141, 255, 0.8))));
	--ui-trwc-shine: var(--_trwc-muted, light-dark(rgba(0, 0, 0, 0.22), rgba(255, 255, 255, 0.35)));
	--ui-trwc-shadow: var(--_trwc-shadow, var(--ui-trwc-default-shadow));
	--ui-trwc-pop: var(--_trwc-pop, var(--ui-trwc-default-pop));
	--ui-trwc-default-shadow: 0 0 0 .5px light-dark(rgb(0 0 0 / .06),rgb(255 255 255 / .1)), 0 1px 2px 0 light-dark(rgb(0 0 0 / .05),rgb(0 0 0 / .4));
	--ui-trwc-default-pop: 0 0 0 .5px light-dark(rgb(0 0 0 / .08),rgb(255 255 255 / .12)), 0 12px 28px -10px light-dark(rgb(0 0 0 / .18),rgb(0 0 0 / .6));
	--ui-trwc-row: 30px;
	--ui-trwc-bar: 14px;
	--ui-trwc-axis: 30px;
	--ui-trwc-name: 232px;
	--ui-trwc-pad: 10px;
	--ui-trwc-gap: 14px;
	--ui-trwc-end: 16px;
	--ui-trwc-indent: 14px;
	--ui-trwc-depth: 8;
	--ui-trwc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
	--ui-trwc-range: 10000;
	position: relative;
	box-sizing: border-box;
	width: 100%;
	border-radius: calc(var(--paui-radius-lg, 10px) + 2px);
	background: var(--ui-trwc-card);
	box-shadow: var(--ui-trwc-shadow);
	container: ui-trwc / inline-size;
	font-family: var(
		--paui-font,
		"Inter",
		"InterVariable",
		ui-sans-serif,
		system-ui,
		-apple-system,
		"Segoe UI",
		Roboto,
		sans-serif
	);
	font-size: 13px;
	font-weight: 400;
	line-height: 20px;
	color: var(--ui-trwc-text);
	text-align: left;
	-webkit-font-smoothing: antialiased;
}
:host([theme="host"]) .ui-trwc {
	--_trwc-surface: var(--paui-surface);
	--_trwc-raised: var(--paui-surface-raised);
	--_trwc-ink: var(--paui-ink);
	--_trwc-muted: var(--paui-muted);
	--_trwc-border: var(--paui-border);
	--_trwc-strong-border: var(--paui-border-strong, var(--paui-border));
	--_trwc-subtle: var(--paui-subtle);
	--_trwc-accent: var(--paui-accent);
	--_trwc-focus: var(--paui-focus);
	--_trwc-running: var(--paui-info, var(--paui-accent));
	--_trwc-running-soft: var(--paui-info-soft);
	--_trwc-success: var(--paui-success);
	--_trwc-success-soft: var(--paui-success-soft);
	--_trwc-warn: var(--paui-warn);
	--_trwc-warn-soft: var(--paui-warn-soft);
	--_trwc-danger: var(--paui-danger);
	--_trwc-danger-soft: var(--paui-danger-soft);
	--_trwc-shadow: var(--paui-shadow-card);
	--_trwc-pop: var(--paui-shadow-popover);
}
:host([view="chart"]) {
	min-width: 0;
}
:host([view="chart"]) .ui-trwc {
	border-radius: 0;
	box-shadow: none;
}
:host([view="chart"]) :is(.ui-trwc__bar-head, .ui-trwc__stats),
.ui-trwc :is(.ui-trwc__stats, .ui-trwc__bar, .ui-trwc__tag, .ui-trwc__mark, .ui-trwc__meta)[hidden] {
	display: none;
}
:host([view="chart"]) .ui-trwc__body {
	padding-bottom: 4px;
}
:host([metrics="provided"]) .ui-trwc__stats {
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 82px), 1fr));
}
.ui-trwc *,
.ui-trwc *::before,
.ui-trwc *::after {
	box-sizing: border-box;
}
:where(.ui-trwc) button {
	margin: 0;
	padding: 0;
	border: 0;
	background: none;
	font: inherit;
	color: inherit;
	text-align: inherit;
	cursor: pointer;
	-webkit-tap-highlight-color: transparent;
}
.ui-trwc button:focus-visible {
	outline: 2px solid var(--ui-trwc-focus);
	outline-offset: 2px;
}
.ui-trwc :is(p, dl, dd) {
	margin: 0;
}
.ui-trwc svg {
	display: block;
	flex: none;
}
.ui-trwc__bar-head {
	display: flex;
	align-items: center;
	gap: 8px;
	min-width: 0;
	padding: 12px 14px 12px 16px;
	border-bottom: 0.5px solid var(--ui-trwc-line);
}
.ui-trwc__spark {
	display: grid;
	flex: none;
	place-items: center;
	width: 16px;
	color: var(--ui-trwc-accent);
}
.ui-trwc__heading {
	flex: 0 1 auto;
	min-width: 0;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
	font-weight: 500;
	color: var(--ui-trwc-strong);
}
.ui-trwc__task {
	flex: 1;
	min-width: 0;
	overflow: hidden;
	color: var(--ui-trwc-muted);
	white-space: nowrap;
	text-overflow: ellipsis;
}
.ui-trwc__pill {
	display: inline-flex;
	flex: none;
	align-items: center;
	gap: 5px;
	height: 20px;
	padding: 0 7px;
	border-radius: var(--paui-radius-sm, 5px);
	background: var(--ui-trwc-fill);
	font-size: 12px;
	font-weight: 500;
	line-height: 16px;
	color: var(--ui-trwc-text);
	white-space: nowrap;
}
.ui-trwc__pill[data-status="running"] {
	background: var(--ui-trwc-brand-bg);
	color: var(--ui-trwc-brand-fg);
}
.ui-trwc__pill[data-status="done"] {
	background: var(--ui-trwc-ok-bg);
	color: var(--ui-trwc-ok-fg);
}
.ui-trwc__pill[data-status="failed"] {
	background: var(--ui-trwc-error-bg);
	color: var(--ui-trwc-error-ink);
}
.ui-trwc__pulse {
	width: 6px;
	height: 6px;
	border-radius: 50%;
	background: currentColor;
	animation: ui-trwc-pulse 1400ms ease-in-out infinite;
}
.ui-trwc__stats {
	display: grid;
	grid-template-columns: repeat(6, minmax(0, 1fr));
	padding: 12px 0;
	border-bottom: 0.5px solid var(--ui-trwc-line);
}
.ui-trwc__stat {
	display: grid;
	gap: 2px;
	min-width: 0;
	padding: 0 16px;
}
.ui-trwc__stat:first-child {
	padding-left: 22px;
}
.ui-trwc__stat:last-child {
	padding-right: 10px;
}
.ui-trwc__stat + .ui-trwc__stat {
	border-left: 0.5px solid var(--ui-trwc-line);
}
.ui-trwc__stat dt {
	overflow: hidden;
	font-size: 10px;
	font-weight: 500;
	line-height: 16px;
	letter-spacing: 0.5px;
	text-transform: uppercase;
	color: var(--ui-trwc-muted);
	white-space: nowrap;
	text-overflow: ellipsis;
}
.ui-trwc__stat dd {
	overflow: hidden;
	font-size: 15px;
	font-weight: 500;
	line-height: 24px;
	color: var(--ui-trwc-ink);
	white-space: nowrap;
	font-variant-numeric: tabular-nums;
}
.ui-trwc__stat[data-kind="failed"] dd {
	color: var(--ui-trwc-error-ink);
}
.ui-trwc__body {
	position: relative;
	padding-bottom: 18px;
}
.ui-trwc__layer {
	position: absolute;
	top: 0;
	bottom: 0;
	left: calc(var(--ui-trwc-pad) + var(--ui-trwc-name) + var(--ui-trwc-gap));
	right: var(--ui-trwc-end);
	overflow: hidden;
	pointer-events: none;
}
.ui-trwc__tick {
	position: absolute;
	top: 0;
	bottom: 0;
	left: calc(var(--v) * 100% / var(--ui-trwc-range));
	width: 0.5px;
	background: var(--ui-trwc-grid);
	animation: ui-trwc-fade 420ms ease both;
	transition: opacity 420ms ease;
}
.ui-trwc__tick[data-zero] {
	width: 0.5px;
	background: var(--ui-trwc-zero);
}
.ui-trwc__tick[data-leaving] {
	opacity: 0;
}
:is(.ui-trwc__tick > span, .ui-trwc__measure) {
	position: absolute;
	top: 7px;
	left: 6px;
	font-size: 12px;
	line-height: 16px;
	color: var(--ui-trwc-muted);
	white-space: nowrap;
	font-variant-numeric: tabular-nums;
}
.ui-trwc__measure-clip {
	position: absolute;
	width: 0;
	height: 0;
	overflow: hidden;
	visibility: hidden;
	pointer-events: none;
}
.ui-trwc__measure {
	width: max-content;
	white-space: pre;
}
.ui-trwc__measure > span {
	display: inline-block;
}
.ui-trwc__now {
	position: absolute;
	top: 0;
	bottom: 0;
	left: calc(var(--ui-trwc-at) * 100% / var(--ui-trwc-range));
	width: 1px;
	background: var(--ui-trwc-now);
}
.ui-trwc__now::before {
	content: "";
	position: absolute;
	top: calc(var(--ui-trwc-axis) - 2.5px);
	left: -2px;
	width: 5px;
	height: 5px;
	border-radius: 50%;
	background: var(--paui-waterfall-line, var(--paui-chart-line, var(--ui-trwc-accent)));
	box-shadow: 0 0 0 3px var(--ui-trwc-card);
}
.ui-trwc__axis {
	display: flex;
	align-items: center;
	height: var(--ui-trwc-axis);
	padding-left: calc(var(--ui-trwc-pad) + 6px);
	border-bottom: 0.5px solid var(--ui-trwc-line);
	font-size: 10px;
	font-weight: 500;
	line-height: 16px;
	letter-spacing: 0.5px;
	text-transform: uppercase;
	color: var(--ui-trwc-muted);
}
.ui-trwc__rows {
	position: relative;
	padding-top: 4px;
}
.ui-trwc__row {
	display: grid;
	grid-template-columns: var(--ui-trwc-name) minmax(0, 1fr);
	column-gap: var(--ui-trwc-gap);
	height: var(--ui-trwc-row);
	padding: 0 var(--ui-trwc-end) 0 var(--ui-trwc-pad);
	overflow: hidden;
	outline: none;
	cursor: pointer;
	transition:
		height 360ms var(--ui-trwc-ease),
		opacity 260ms ease,
		background-color 140ms ease;
	animation: ui-trwc-row 420ms var(--ui-trwc-ease) backwards;
}
.ui-trwc__row:hover {
	background: var(--ui-trwc-hover);
}
.ui-trwc__row[data-open] {
	background: var(--ui-trwc-selected);
}
.ui-trwc__row[data-highlighted] {
	box-shadow: inset 2px 0 var(--ui-trwc-highlight);
}
.ui-trwc__row:focus-visible {
	outline: 2px solid var(--ui-trwc-focus);
	outline-offset: -2px;
}
.ui-trwc__row:is([data-hidden], [data-leaving]) {
	height: 0;
	opacity: 0;
	pointer-events: none;
}
.ui-trwc__row[data-leaving] {
	animation: ui-trwc-leave 280ms var(--ui-trwc-ease) both;
}
.ui-trwc__row[data-leaving][data-hidden] {
	animation: none;
}
.ui-trwc__row[data-leaving]
	:is(.ui-trwc__bar, .ui-trwc__tag, .ui-trwc__more, .ui-trwc__slow) {
	animation: none;
}
.ui-trwc__name {
	display: flex;
	align-items: center;
	min-width: 0;
	height: var(--ui-trwc-row);
}
.ui-trwc__guides {
	flex: none;
	align-self: stretch;
	background: repeating-linear-gradient(
		90deg,
		transparent 0 7.75px,
		var(--ui-trwc-guide) 7.75px 8.25px,
		transparent 8.25px var(--ui-trwc-indent)
	);
}
.ui-trwc__chev {
	display: grid;
	flex: none;
	place-items: center;
	width: 16px;
	height: 20px;
	margin-right: 4px;
	border-radius: calc(var(--paui-radius-sm, 5px) - 1px);
	color: var(--ui-trwc-muted);
	transition:
		background-color 140ms ease,
		color 140ms ease;
}
.ui-trwc__chev:not([data-leaf]):hover {
	background: var(--ui-trwc-fill);
	color: var(--ui-trwc-ink);
}
.ui-trwc__chev > svg {
	transition: transform 240ms var(--ui-trwc-ease);
}
.ui-trwc__row[data-folded] .ui-trwc__chev > svg {
	transform: rotate(-90deg);
}
.ui-trwc__icon {
	display: grid;
	flex: none;
	place-items: center;
	width: 20px;
	height: 20px;
	margin-right: 8px;
	border-radius: 5px;
	background: var(--ui-trwc-card);
	box-shadow: var(--ui-trwc-shadow);
}
.ui-trwc__icon > svg {
	width: 12px;
	height: 12px;
}
.ui-trwc__swatch {
	width: 8px;
	height: 8px;
	border-radius: 2px;
	background: var(--k-mark);
}
.ui-trwc__label {
	display: flex;
	align-items: baseline;
	gap: 6px;
	flex: 1;
	min-width: 0;
	overflow: hidden;
	white-space: nowrap;
}
.ui-trwc__title {
	flex: none;
	max-width: 100%;
	overflow: hidden;
	color: var(--ui-trwc-ink);
	text-overflow: ellipsis;
}
.ui-trwc__row[data-parent] .ui-trwc__title {
	font-weight: 500;
	color: var(--ui-trwc-strong);
}
.ui-trwc__detail {
	min-width: 0;
	overflow: hidden;
	font-size: 12px;
	color: var(--ui-trwc-muted);
	text-overflow: ellipsis;
}
.ui-trwc__more {
	flex: none;
	height: 18px;
	margin-left: 6px;
	padding: 0 5px;
	border-radius: calc(var(--paui-radius-sm, 5px) - 1px);
	background: var(--ui-trwc-fill);
	font-size: 11px;
	font-weight: 500;
	line-height: 18px;
	color: var(--ui-trwc-text);
	font-variant-numeric: tabular-nums;
	animation: ui-trwc-pop 220ms var(--ui-trwc-ease) both;
}
.ui-trwc__state {
	display: grid;
	flex: none;
	place-items: center;
	width: 16px;
	margin-left: 4px;
}
.ui-trwc__state[data-status="running"] {
	color: var(--ui-trwc-brand-fg);
}
.ui-trwc__state[data-status="failed"] {
	color: var(--ui-trwc-error-ink);
}
.ui-trwc__spin {
	animation: ui-trwc-spin 900ms linear infinite;
}
.ui-trwc__meta {
	display: none;
}
.ui-trwc [data-kind] {
	--k-bg: var(--paui-waterfall-bar-agent, var(--paui-waterfall-bar, var(--paui-chart-bar, var(--ui-trwc-agent-bg))));
	--k-edge: var(--ui-trwc-agent-edge);
	--k-ink: var(--ui-trwc-agent-ink);
	--k-mark: var(--ui-trwc-agent-mark);
}
.ui-trwc [data-kind="llm"] {
	--k-bg: var(--paui-waterfall-bar-llm, var(--paui-waterfall-bar, var(--paui-chart-bar, var(--ui-trwc-llm-bg))));
	--k-edge: var(--ui-trwc-llm-edge);
	--k-ink: var(--ui-trwc-llm-ink);
	--k-mark: var(--ui-trwc-llm-mark);
}
.ui-trwc [data-kind="tool"] {
	--k-bg: var(--paui-waterfall-bar-tool, var(--paui-waterfall-bar, var(--paui-chart-bar, var(--ui-trwc-tool-bg))));
	--k-edge: var(--ui-trwc-tool-edge);
	--k-ink: var(--ui-trwc-tool-ink);
	--k-mark: var(--ui-trwc-tool-mark);
}
.ui-trwc [data-kind][data-status="failed"] {
	--k-bg: var(--paui-waterfall-bar-error, var(--paui-waterfall-bar, var(--paui-chart-bar, var(--ui-trwc-error-bg))));
	--k-edge: var(--_trwc-danger, var(--ui-trwc-error-edge));
	--k-ink: var(--ui-trwc-error-ink);
	--k-mark: var(--_trwc-danger, var(--ui-trwc-error-mark));
}
.ui-trwc__track {
	position: relative;
	min-width: 0;
	height: var(--ui-trwc-row);
	overflow: hidden;
}
.ui-trwc__bar {
	position: absolute;
	top: calc(50% - var(--ui-trwc-bar) / 2);
	left: calc(var(--s) * 100% / var(--ui-trwc-range));
	width: max(3px, calc(var(--d) * 100% / var(--ui-trwc-range)));
	height: var(--ui-trwc-bar);
	overflow: hidden;
	border-radius: 4px;
	background: var(--k-bg);
	box-shadow: inset 0 0 0 0.5px var(--k-edge);
	transition:
		box-shadow 160ms ease,
		background-color 240ms ease,
		opacity 240ms ease;
	animation: ui-trwc-grow 560ms var(--ui-trwc-ease) backwards;
}
.ui-trwc__row:is(:hover, [data-open]) .ui-trwc__bar {
	box-shadow: inset 0 0 0 1px var(--k-mark);
}
.ui-trwc__row[data-folded] .ui-trwc__bar {
	opacity: 0.75;
}
.ui-trwc__mark {
	position: absolute;
	top: calc(50% - 2.5px);
	left: calc(var(--s) * 100% / var(--ui-trwc-range));
	width: max(2px, calc(var(--d) * 100% / var(--ui-trwc-range)));
	height: 5px;
	border-radius: 1.5px;
	background: var(--k-mark);
	opacity: 0;
	transform: scaleY(0.2);
	transition:
		opacity 200ms ease,
		transform 200ms var(--ui-trwc-ease);
	pointer-events: none;
}
.ui-trwc__row[data-folded] .ui-trwc__mark {
	opacity: 0.9;
	transform: none;
	transition-delay: 140ms;
}
.ui-trwc__bar[data-status="running"]::before {
	content: "";
	position: absolute;
	inset: 0;
	background:
		linear-gradient(90deg, transparent, var(--ui-trwc-card), transparent) -60px
		0 / 60px 100% no-repeat;
	opacity: 0.7;
	animation: ui-trwc-sweep 1500ms linear infinite;
}
.ui-trwc__bar[data-status="running"]::after {
	content: "";
	position: absolute;
	top: 0;
	right: 0;
	bottom: 0;
	width: min(28px, 100%);
	background: linear-gradient(90deg, transparent, var(--k-edge));
	animation: ui-trwc-glow 1100ms ease-in-out infinite alternate;
}
.ui-trwc__tag {
	position: absolute;
	top: calc(50% - 9px);
	display: flex;
	align-items: center;
	gap: 6px;
	height: 18px;
	padding: 0 4px;
	border-radius: 4px;
	background: var(--ui-trwc-card);
	font-size: 12px;
	line-height: 16px;
	color: var(--ui-trwc-text);
	white-space: nowrap;
	font-variant-numeric: tabular-nums;
	pointer-events: none;
}
.ui-trwc__tag[data-side="after"] {
	left: calc((var(--s) + var(--d)) * 100% / var(--ui-trwc-range) + 2px);
}
.ui-trwc__tag[data-side="untimed"] {
	left: 0;
}
.ui-trwc__tag[data-side="inside"] {
	right: calc(100% - (var(--s) + var(--d)) * 100% / var(--ui-trwc-range) + 2px);
	flex-direction: row-reverse;
	background: none;
	color: var(--k-ink);
}
.ui-trwc__tag[data-side="before"] {
	right: calc(100% - var(--s) * 100% / var(--ui-trwc-range) + 2px);
	flex-direction: row-reverse;
}
.ui-trwc__row[data-open] .ui-trwc__tag {
	background: none;
}
.ui-trwc__row[data-status="failed"] .ui-trwc__tag {
	color: var(--ui-trwc-error-ink);
}
.ui-trwc__slow {
	flex: none;
	height: 16px;
	padding: 0 5px;
	border-radius: calc(var(--paui-radius-sm, 5px) - 1px);
	background: var(--ui-trwc-slow-bg);
	font-size: 10px;
	font-weight: 500;
	line-height: 16px;
	letter-spacing: 0.3px;
	text-transform: uppercase;
	color: var(--ui-trwc-slow-fg);
	animation: ui-trwc-pop 260ms var(--ui-trwc-ease) both;
}
.ui-trwc__amount[data-live] {
	background:
		linear-gradient(
			90deg,
			currentColor 0%,
			currentColor 38%,
			var(--ui-trwc-shine) 50%,
			currentColor 62%,
			currentColor 100%
		)
		0 0 / 300% 100%;
	-webkit-background-clip: text;
	background-clip: text;
	-webkit-text-fill-color: transparent;
	animation: ui-trwc-shine 1100ms linear infinite;
}
.ui-trwc__pop {
	position: absolute;
	top: 0;
	left: 0;
	z-index: 5;
	display: grid;
	gap: 10px;
	width: min(320px, calc(100% - 16px));
	padding: 12px;
	border-radius: var(--paui-radius-lg, 10px);
	background: var(--ui-trwc-raised);
	box-shadow: var(--ui-trwc-pop);
	cursor: auto;
	transform-origin: 24px top;
	animation: ui-trwc-open 220ms var(--ui-trwc-ease) both;
}
.ui-trwc__pop[data-side="above"] {
	transform-origin: 24px bottom;
}
.ui-trwc__pop[data-closing] {
	animation: ui-trwc-close 160ms ease forwards;
	pointer-events: none;
}
.ui-trwc__pop-head {
	display: flex;
	align-items: center;
	min-width: 0;
}
.ui-trwc__pop-head .ui-trwc__icon {
	width: 28px;
	height: 28px;
	margin-right: 10px;
	border-radius: 6px;
}
.ui-trwc__pop-head .ui-trwc__icon > svg {
	width: 15px;
	height: 15px;
}
.ui-trwc__pop-who {
	display: grid;
	flex: 1;
	min-width: 0;
}
.ui-trwc__pop-name {
	overflow: hidden;
	font-weight: 500;
	line-height: 18px;
	color: var(--ui-trwc-strong);
	overflow-wrap: anywhere;
}
.ui-trwc__pop-kind {
	overflow: hidden;
	font-size: 12px;
	line-height: 16px;
	color: var(--ui-trwc-muted);
	overflow-wrap: anywhere;
}
.ui-trwc__pop-head .ui-trwc__pill {
	height: 18px;
	margin-left: 8px;
	padding: 0 6px;
	font-size: 11px;
	border-radius: calc(var(--paui-radius-sm, 5px) - 1px);
}
.ui-trwc__close {
	display: grid;
	flex: none;
	place-items: center;
	width: 28px;
	height: 28px;
	margin: -2px -4px 0 4px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 1px);
	color: var(--ui-trwc-muted);
	transition:
		background-color 140ms ease,
		color 140ms ease;
}
.ui-trwc__close:hover {
	background: var(--ui-trwc-fill);
	color: var(--ui-trwc-ink);
}
.ui-trwc__pop-stats {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 8px;
	padding: 8px 10px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 3px);
	background: var(--ui-trwc-wash);
	box-shadow: inset 0 0 0 0.5px var(--ui-trwc-line);
}
.ui-trwc__pop-stats dt {
	font-size: 10px;
	font-weight: 500;
	line-height: 16px;
	letter-spacing: 0.5px;
	text-transform: uppercase;
	color: var(--ui-trwc-muted);
}
.ui-trwc__pop-stats dd {
	font-weight: 500;
	line-height: 20px;
	color: var(--ui-trwc-ink);
	font-variant-numeric: tabular-nums;
}
.ui-trwc__pop-error {
	display: flex;
	gap: 8px;
	padding: 8px 10px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 3px);
	background: var(--ui-trwc-error-bg);
	font-size: 12px;
	line-height: 16px;
	color: var(--ui-trwc-error-ink);
}
.ui-trwc__pop-error > svg {
	margin-top: 2px;
}
.ui-trwc__pop-error-text {
	min-width: 0;
	overflow-wrap: anywhere;
}
.ui-trwc__pop-io {
	display: grid;
	gap: 2px;
}
.ui-trwc__pop-io > span {
	font-size: 10px;
	font-weight: 500;
	line-height: 16px;
	letter-spacing: 0.5px;
	text-transform: uppercase;
	color: var(--ui-trwc-muted);
}
.ui-trwc__pop-io > p {
	display: -webkit-box;
	overflow: hidden;
	overflow-wrap: anywhere;
	font-size: 12px;
	line-height: 16px;
	color: var(--ui-trwc-text);
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical;
}
@container ui-trwc (max-width: 560px) {
	.ui-trwc__bar-head {
		padding: 10px 12px;
	}
	.ui-trwc__stats {
		grid-template-columns: repeat(3, minmax(0, 1fr));
		row-gap: 10px;
		padding: 10px 0;
	}
	.ui-trwc__stat {
		padding: 0 12px;
	}
	.ui-trwc__stat:is(:first-child, :nth-child(4)) {
		padding-left: 16px;
	}
	.ui-trwc__stat:is(:nth-child(3), :last-child) {
		padding-right: 8px;
	}
	.ui-trwc__stat:nth-child(4) {
		border-left: 0;
	}
	.ui-trwc__body {
		--ui-trwc-row: 46px;
		--ui-trwc-depth: 6;
		--ui-trwc-bar: 10px;
		--ui-trwc-end: 12px;
	}
	.ui-trwc__layer {
		left: var(--ui-trwc-pad);
		right: var(--ui-trwc-end);
	}
	.ui-trwc__tick {
		bottom: auto;
		height: var(--ui-trwc-axis);
	}
	.ui-trwc__now {
		bottom: auto;
		height: var(--ui-trwc-axis);
	}
	.ui-trwc__axis > span {
		display: none;
	}
	.ui-trwc__row {
		grid-template-columns: minmax(0, 1fr);
		grid-template-rows: 28px 12px;
		column-gap: 0;
	}
	.ui-trwc__name {
		height: 28px;
	}
	.ui-trwc__track {
		height: 12px;
	}
	.ui-trwc__bar {
		border-radius: 3px;
	}
	.ui-trwc__mark {
		top: calc(50% - 2px);
		height: 4px;
	}
	.ui-trwc__tag {
		display: none;
	}
	.ui-trwc__meta {
		display: flex;
		flex: none;
		align-items: center;
		gap: 6px;
		margin-left: 8px;
		font-size: 12px;
		line-height: 16px;
		color: var(--ui-trwc-text);
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
	}
	.ui-trwc__row[data-status="failed"] .ui-trwc__meta {
		color: var(--ui-trwc-error-ink);
	}
	.ui-trwc__pop-stats {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
}
@container ui-trwc (max-width: 400px) {
	.ui-trwc__stat {
		padding-inline: 10px;
	}
	.ui-trwc__stat:is(:first-child, :nth-child(4)) {
		padding-left: 14px;
	}
	.ui-trwc__stat dt {
		letter-spacing: 0.2px;
	}
	:host(:not([view="chart"])) .ui-trwc__meta-cost {
		display: none;
	}
	.ui-trwc__meta .ui-trwc__slow {
		width: 6px;
		height: 6px;
		padding: 0;
		border-radius: 50%;
		background: var(--ui-trwc-slow-fg);
		font-size: 0;
	}
}
@container ui-trwc (max-width: 360px) {
	.ui-trwc__detail {
		display: none;
	}
	:host([view="chart"]) .ui-trwc__body {
		--ui-trwc-depth: 5;
		--ui-trwc-indent: 10px;
	}
	:host([view="chart"]) .ui-trwc__guides {
		background: repeating-linear-gradient(90deg, transparent 0 4px, var(--ui-trwc-guide) 4px 5px, transparent 5px var(--ui-trwc-indent));
	}
}
:host([bar="inline"]) .ui-trwc__body {
	--ui-trwc-name: min(46cqi, 232px);
	--ui-trwc-gap: 10px;
	--ui-trwc-depth: 3;
	--ui-trwc-indent: 6px;
}
:host([theme="host"][bar="inline"]) .ui-trwc__body {
	--ui-trwc-row: var(--paui-row-min-height, 30px);
	--ui-trwc-pad: var(--paui-row-padding-inline, 10px);
	--ui-trwc-end: var(--paui-row-padding-inline, 10px);
	--ui-trwc-axis: max(30px, calc(var(--paui-row-meta-size, .75rem) * 1.33 + 14px));
	font-size: var(--paui-row-font-size, .8125rem);
	line-height: 1.4;
}
:host([bar="inline"]) .ui-trwc__layer {
	left: calc(var(--ui-trwc-pad) + var(--ui-trwc-name) + var(--ui-trwc-gap));
}
:host([bar="inline"]) .ui-trwc__row {
	grid-template-columns: var(--ui-trwc-name) minmax(0, 1fr);
	grid-template-rows: auto;
	column-gap: var(--ui-trwc-gap);
}
:host([bar="inline"]) .ui-trwc__row:not([data-hidden], [data-leaving]) {
	height: auto;
	min-height: var(--ui-trwc-row);
}
:host([bar="inline"]) .ui-trwc__name {
	display: grid;
	grid-template-columns: auto 16px 24px minmax(0, 1fr);
	align-content: center;
	row-gap: 2px;
	height: auto;
	padding-block: 5px;
}
:host([bar="inline"]) .ui-trwc__guides {
	grid-column: 1;
	grid-row: 1 / span 3;
	background: repeating-linear-gradient(90deg, transparent 0 2px, var(--ui-trwc-guide) 2px 3px, transparent 3px var(--ui-trwc-indent));
}
:host([bar="inline"]) .ui-trwc__chev {
	grid-column: 2;
	grid-row: 1;
	margin: 0;
}
:host([bar="inline"]) .ui-trwc__icon {
	grid-column: 3;
	grid-row: 1;
	margin: 0;
}
:host([bar="inline"]) .ui-trwc__label {
	display: grid;
	grid-column: 4;
	grid-row: 1;
	gap: 0;
	white-space: normal;
}
:host([bar="inline"]) :is(.ui-trwc__title, .ui-trwc__detail) {
	overflow-wrap: anywhere;
}
:host([bar="inline"]) .ui-trwc__meta:not([hidden]) {
	display: flex;
	grid-column: 2 / -1;
	grid-row: 2;
	flex-wrap: wrap;
	gap: 4px;
	min-width: 0;
	margin: 0;
	font-size: var(--paui-row-meta-size, .75rem);
	line-height: 1.33;
	font-variant-numeric: tabular-nums;
	white-space: normal;
	overflow-wrap: anywhere;
}
:host([bar="inline"]) .ui-trwc__more {
	grid-column: 2 / 4;
	grid-row: 3;
	justify-self: start;
	margin: 0;
}
:host([bar="inline"]) .ui-trwc__state {
	grid-column: 4;
	grid-row: 3;
	margin: 0;
}
:host([bar="inline"]) .ui-trwc__track {
	align-self: stretch;
	height: auto;
}
:host([bar="inline"]) .ui-trwc__tag {
	display: none;
}
:host([theme="host"][bar="inline"]) :is(.ui-trwc__tick > span, .ui-trwc__measure) {
	font-size: var(--paui-row-meta-size, .75rem);
	line-height: 1.33;
}
@container ui-trwc (max-width: 16rem) {
	:host([bar="inline"]) [data-explicit-step] .ui-trwc__tick:nth-child(even) > span {
		visibility: hidden;
	}
}
@keyframes ui-trwc-row {
	from {
		height: 0;
		opacity: 0;
		transform: translateY(-4px);
	}
}
@keyframes ui-trwc-leave {
	from {
		height: var(--ui-trwc-row);
		opacity: 1;
	}
	to {
		height: 0;
		opacity: 0;
	}
}
@keyframes ui-trwc-grow {
	from {
		clip-path: inset(0 100% 0 0 round 4px);
	}
	to {
		clip-path: inset(0 0 0 0 round 4px);
	}
}
@keyframes ui-trwc-fade {
	from {
		opacity: 0;
	}
}
@keyframes ui-trwc-pop {
	from {
		opacity: 0;
		transform: scale(0.9);
	}
}
@keyframes ui-trwc-open {
	from {
		opacity: 0;
		transform: translateY(-4px) scale(0.96);
	}
}
@keyframes ui-trwc-close {
	to {
		opacity: 0;
		transform: translateY(-3px) scale(0.97);
	}
}
@keyframes ui-trwc-sweep {
	to {
		background-position: calc(100% + 60px) 0;
	}
}
@keyframes ui-trwc-glow {
	from {
		opacity: 0.45;
	}
	to {
		opacity: 1;
	}
}
@keyframes ui-trwc-pulse {
	50% {
		opacity: 0.35;
	}
}
@keyframes ui-trwc-spin {
	to {
		transform: rotate(360deg);
	}
}
@keyframes ui-trwc-shine {
	from {
		background-position: 100% 0;
	}
	to {
		background-position: 0 0;
	}
}
@media (pointer: coarse) {
	.ui-trwc__chev {
		width: 24px;
		height: 28px;
		margin-left: -4px;
	}
}
@media (prefers-reduced-motion: reduce) {
	.ui-trwc *,
	.ui-trwc *::before,
	.ui-trwc *::after {
		animation: none !important;
		transition: none !important;
	}
}

:host { display: block; }
.ui-trwc__pop[hidden] { display: none; }
.ui-trwc__icon > img { display:block; flex:none; width:12px; height:12px; }
.ui-trwc__pop-head .ui-trwc__icon > img { width:15px; height:15px; }
.ui-trwc__empty { padding:24px 16px; color:var(--ui-trwc-muted); }

:host-context([data-theme="light"]) .ui-trwc { --ui-trwc-default-shadow:0 0 0 .5px rgb(0 0 0 / .06),0 1px 1px -1px rgb(0 0 0 / .1),0 1px 2px 0 rgb(0 0 0 / .05); --ui-trwc-default-pop:0 0 0 .5px rgb(0 0 0 / .08),0 12px 28px -10px rgb(0 0 0 / .18),0 1px 2px rgb(0 0 0 / .05); }
:host([hidden]) { display: none; }
`;

const SVG_SHAPES = {
	chevron: [
		[
			"path",
			{
				d: "M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9",
				"stroke-width": "1.8",
			},
		],
	],
	close: [["path", { d: "M19 5L5 19M5 5L19 19", "stroke-width": "1.8" }]],
	spinner: [
		[
			"circle",
			{
				cx: "12",
				cy: "12",
				r: "8.5",
				"stroke-opacity": ".25",
				"stroke-width": "2.5",
			},
		],
		["path", { d: "M12 3.5A8.5 8.5 0 0 1 20.5 12", "stroke-width": "2.5" }],
	],
	error: [
		[
			"path",
			{
				d: "M13.9248 21H10.0752C5.44476 21 3.12955 21 2.27636 19.4939C1.42317 17.9879 2.60736 15.9914 4.97574 11.9985L6.90057 8.75333C9.17559 4.91778 10.3131 3 12 3C13.6869 3 14.8244 4.91777 17.0994 8.75332L19.0243 11.9985C21.3926 15.9914 22.5768 17.9879 21.7236 19.4939C20.8704 21 18.5552 21 13.9248 21Z",
				"stroke-width": "2",
			},
		],
		["path", { d: "M12 9V13", "stroke-width": "2.2" }],
		["path", { d: "M12 16.8V17", "stroke-width": "2.6" }],
	],
};

export class PauiTraceWaterfall extends HTMLElement {
	static observedAttributes = ["detail-mode", "metrics"];

	#trace = {};
	#entries = [];
	#collapsed = new Set();
	#highlighted = new Set();
	#selected = null;
	#focus = null;
	#clock = 0;
	#assignedAt = 0;
	#timer;
	#events;
	#rows = [];
	#total = 0;
	#resize;
	#closeTimer;
	#axisMetrics;
	#axisScale;

	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this.shadowRoot.innerHTML = `<style>${TRACE_STYLE}</style>
		<section class="panel ui-trwc">
			<header class="summary ui-trwc__bar-head"><span class="ui-trwc__spark"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1.2c.4 2.9 1.9 4.4 4.8 4.8-2.9.4-4.4 1.9-4.8 4.8C6.6 7.9 5.1 6.4 2.2 6 5.1 5.6 6.6 4.1 7 1.2Z" fill="currentColor"/><circle cx="11.6" cy="11.4" r="1.1" fill="currentColor" opacity=".55"/></svg></span><span class="ui-trwc__heading"></span><span class="ui-trwc__task" dir="auto"></span><span class="ui-trwc__pill" id="status" aria-live="polite"></span></header>
			<div class="ui-trwc__card"><dl class="ui-trwc__stats" id="totals"></dl>
			<div class="ui-trwc__body">
				<div class="ui-trwc__layer" aria-hidden="true"></div>
				<div class="ui-trwc__measure-clip" aria-hidden="true"><span class="ui-trwc__measure" part="tick">${Array.from("0123456789.ms ", (glyph) => `<span>${glyph}</span>`).join("")}</span></div>
				<div class="axis ui-trwc__axis" part="axis" aria-hidden="true"><span></span></div>
				<div id="rows" class="ui-trwc__rows" role="tree"></div>
				<section class="detail ui-trwc__pop" id="detail" role="dialog" hidden></section>
			</div>
		</div></section>`;
		// Applying trace can set highlightedIds, so remove all own properties first.
		const pending = [];
		for (const property of ["trace", "selectedId", "highlightedIds"]) {
			if (!Object.hasOwn(this, property)) continue;
			pending.push([property, this[property]]);
			delete this[property];
		}
		for (const [property, value] of pending) this[property] = value;
	}

	connectedCallback() {
		this.#events?.abort();
		this.#events = new AbortController();
		this.shadowRoot.addEventListener("click", (event) => this.#click(event), {
			signal: this.#events.signal,
		});
		this.shadowRoot.addEventListener("keydown", (event) => this.#key(event), {
			signal: this.#events.signal,
		});
		this.ownerDocument.addEventListener(
			"pointerdown",
			(event) => {
				if (
					!this.#externalDetail &&
					this.#selected !== null &&
					!event.composedPath().includes(this)
				)
					this.#closeDetail(false);
			},
			{ signal: this.#events.signal },
		);
		this.#resize = new ResizeObserver(() => {
			this.#measureAxis();
			this.#positionDetail();
			this.#positionTags();
		});
		this.#resize.observe(this);
		this.#resize.observe(this.shadowRoot.querySelector(".ui-trwc__layer"));
		this.#resize.observe(this.shadowRoot.querySelector(".ui-trwc__measure"));
		this.#render();
		this.#startClock();
	}

	disconnectedCallback() {
		clearInterval(this.#timer);
		clearTimeout(this.#closeTimer);
		this.#closeTimer = undefined;
		this.#events?.abort();
		this.#resize?.disconnect();
	}

	attributeChangedCallback(name) {
		if (name === "detail-mode") {
			const restore =
				this.#externalDetail &&
				this.shadowRoot.activeElement?.matches("[data-close]");
			this.#renderDetail();
			if (restore)
				this.#rows
					.find(({ entry }) => entry.span.id === this.#selected)
					?.row.focus();
			return;
		}
		this.#render();
		this.#startClock();
	}

	get #externalDetail() {
		return this.getAttribute("detail-mode") === "external";
	}

	get #providedMetrics() {
		return this.getAttribute("metrics") === "provided";
	}

	get #hasClock() {
		return (
			Number.isFinite(this.#trace.now) || Number.isFinite(this.#trace.startedAt)
		);
	}

	get selectedId() {
		return this.#selected;
	}

	set selectedId(id) {
		const selected = this.#rows.find(
			({ entry, row }) => entry.span.id === id && !row.inert,
		);
		const next = selected?.entry.span.id ?? null;
		if (next === this.#selected) return;
		const restore =
			next === null && this.shadowRoot.activeElement?.matches("[data-close]");
		const previous = this.#selected;
		this.#selected = next;
		this.#renderSelection();
		if (!this.#externalDetail) this.#renderDetail();
		if (restore) {
			const item = this.#rows.find(({ entry }) => entry.span.id === previous);
			if (item) this.#focusRow(item);
		}
	}

	focusSpan(id) {
		if (id == null || !this.isConnected) return false;
		const target = this.#rows.find(({ entry }) => entry.span.id === id);
		if (!target?.row.checkVisibility({ visibilityProperty: true }))
			return false;
		for (
			let ancestor = target.row;
			ancestor;
			ancestor =
				ancestor.assignedSlot ??
				ancestor.parentElement ??
				ancestor.getRootNode().host
		) {
			if (ancestor.inert) return false;
		}
		return this.#focusRow(target);
	}

	get highlightedIds() {
		return [...this.#highlighted];
	}

	set highlightedIds(ids) {
		this.#highlighted = new Set(Array.isArray(ids) ? ids : []);
		for (const { row, entry } of this.#rows)
			row.toggleAttribute(
				"data-highlighted",
				this.#highlighted.has(entry.span.id),
			);
	}

	set trace(value) {
		const sameRun =
			this.#trace.root?.id != null && value?.root?.id === this.#trace.root.id;
		const elapsed = sameRun ? this.#now() : 0;
		this.#trace = value ?? {};
		this.#entries = [];
		const visit = (span, depth, parent, ancestors) => {
			if (!span || ancestors.has(span)) return 0;
			const entry = {
				span,
				depth,
				parent,
				total: this.#number(span.cost),
				descendants: [],
			};
			this.#entries.push(entry);
			for (const ancestor of ancestors.values())
				ancestor.descendants.push(entry);
			const path = new Map(ancestors).set(span, entry);
			for (const child of span.children ?? [])
				entry.total += visit(child, depth + 1, entry, path);
			return this.#cost(entry);
		};
		this.#total = visit(this.#trace.root, 0, null, new Map());
		this.#clock = Math.max(
			elapsed,
			0,
			...this.#entries.map(({ span }) => this.#number(span.end ?? span.start)),
		);
		this.#assignedAt = Date.now();
		const ids = new Set(this.#entries.map(({ span }) => span.id));
		if (!sameRun) {
			this.#collapsed.clear();
			this.#selected = null;
			this.#focus = null;
		}
		if (Array.isArray(this.#trace.collapsedIds))
			this.#collapsed = new Set(this.#trace.collapsedIds);
		this.#collapsed = new Set([...this.#collapsed].filter((id) => ids.has(id)));
		if (Object.hasOwn(this.#trace, "selectedId"))
			this.#selected = this.#trace.selectedId;
		if (Object.hasOwn(this.#trace, "highlightedIds"))
			this.highlightedIds = this.#trace.highlightedIds;
		if (!ids.has(this.#selected)) this.#selected = null;
		if (!ids.has(this.#focus)) this.#focus = this.#entries[0]?.span.id ?? null;
		this.#render();
		this.#startClock();
	}

	get trace() {
		return this.#trace;
	}
	#number(value) {
		return Number.isFinite(value) ? Math.max(0, value) : 0;
	}
	#label(key) {
		const labels = {
			title: ["실행 흐름", "Trace"],
			panel: ["실행 시간과 비용", "Run timing and cost"],
			calls: ["호출별 실행 시간", "Call durations"],
			empty: ["실행 기록이 아직 없습니다.", "No calls recorded yet."],
			unnamed: ["이름 없는 호출", "Unnamed call"],
			expand: ["하위 호출 펼치기", "Expand children"],
			collapse: ["하위 호출 접기", "Collapse children"],
			details: ["상세", "details"],
			circular: [
				"순환 참조가 있어 내용을 표시할 수 없습니다.",
				"This value contains a circular reference.",
			],
			duration: ["소요 시간", "Duration"],
			cost: ["비용", "Cost"],
			tokens: ["토큰", "Tokens"],
			llmCalls: ["모델 호출", "LLM calls"],
			toolCalls: ["도구 호출", "Tool calls"],
			errors: ["오류", "Errors"],
			span: ["호출", "Span"],
			start: ["시작", "Started"],
			tokensIn: ["입력 토큰", "Tokens in"],
			tokensOut: ["출력 토큰", "Tokens out"],
			input: ["입력", "Input"],
			output: ["출력", "Output"],
			close: ["상세 닫기", "Close details"],
			agent: ["에이전트 실행", "Agent run"],
			subagent: ["하위 에이전트", "Sub-agent"],
			llm: ["모델 호출", "LLM call"],
			tool: ["도구 호출", "Tool call"],
			running: ["실행 중", "Running"],
			live: ["실행 중", "Live"],
			done: ["완료", "Done"],
			failed: ["실패", "Failed"],
			paused: ["일시 정지", "Paused"],
			cancelled: ["취소됨", "Cancelled"],
			unknown: ["상태 미정", "Unknown"],
			slow: ["가장 오래 걸린 호출", "Slowest"],
			ownCost: ["이 호출 비용", "Own cost"],
			totalCost: ["하위 포함 비용", "Including children"],
		};
		return (
			labels[key]?.[/^en(?:-|$)/i.test(this.#trace.locale ?? "") ? 1 : 0] ?? key
		);
	}
	#time(value) {
		if (value < 1000) return `${Math.round(value)}ms`;
		if (value < 10000) return `${(value / 1000).toFixed(1)}s`;
		if (value < 60000) return `${Math.round(value / 1000)}s`;
		const seconds = Math.round(value / 1000);
		return `${Math.floor(seconds / 60)}m${seconds % 60 ? ` ${seconds % 60}s` : ""}`;
	}
	#money(value) {
		return `$${value === 0 ? "0" : value < 0.01 ? Number(value.toFixed(3)) : value.toFixed(2)}`;
	}
	#detailMoney(value) {
		return this.#trace.costBreakdown !== false
			? `$${Number(value.toFixed(8))}`
			: this.#money(value);
	}

	#tokens(value) {
		return value >= 1000 ? `${(value / 1000).toFixed(1)}k` : String(value);
	}
	#status(span) {
		return this.#label(span.status ?? "unknown");
	}
	#cost(entry) {
		return Number.isFinite(entry.span.totalCost)
			? this.#number(entry.span.totalCost)
			: entry.total;
	}
	#displayCost(entry) {
		if (!this.#providedMetrics) return this.#cost(entry) || undefined;
		const { cost, totalCost } = entry.span;
		if (Number.isFinite(totalCost)) return this.#number(totalCost);
		return Number.isFinite(cost) ? this.#number(cost) : undefined;
	}
	#now() {
		if (Number.isFinite(this.#trace.now)) return this.#number(this.#trace.now);
		if (Number.isFinite(this.#trace.startedAt))
			return Math.max(0, Date.now() - this.#trace.startedAt);
		return this.#clock + Date.now() - this.#assignedAt;
	}
	#end(span) {
		return Math.max(
			this.#number(span.start),
			span.status === "running"
				? this.#now()
				: this.#number(span.end ?? span.start),
		);
	}
	#duration(span) {
		const start = this.#number(span.start);
		if (!this.#providedMetrics) return this.#end(span) - start;
		if (!Number.isFinite(span.start)) return undefined;
		if (span.status === "running" && this.#hasClock)
			return Math.max(0, this.#now() - start);
		return Number.isFinite(span.end)
			? Math.max(0, span.end - start)
			: undefined;
	}
	#startClock() {
		clearInterval(this.#timer);
		if (
			this.isConnected &&
			!Number.isFinite(this.#trace.now) &&
			(!this.#providedMetrics || this.#hasClock) &&
			this.#entries.some(({ span }) => span.status === "running")
		)
			this.#timer = setInterval(() => this.#updateTimes(), 100);
	}
	#visible() {
		return this.#entries.filter((entry) => {
			for (let p = entry.parent; p; p = p.parent)
				if (this.#collapsed.has(p.span.id)) return false;
			return true;
		});
	}
	#element(tag, text, name) {
		const element = document.createElement(tag);
		if (text !== undefined) element.textContent = text;
		if (name) element.className = `ui-trwc__${name}`;
		return element;
	}
	#svg(name, size = 12) {
		const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
		for (const [key, value] of Object.entries({
			width: size,
			height: size,
			viewBox: "0 0 24 24",
			fill: "none",
			"aria-hidden": "true",
		}))
			svg.setAttribute(key, value);
		for (const [tag, attributes] of SVG_SHAPES[name]) {
			const shape = document.createElementNS(svg.namespaceURI, tag);
			for (const [key, value] of Object.entries({
				stroke: "currentColor",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				...attributes,
			}))
				shape.setAttribute(key, value);
			svg.append(shape);
		}
		return svg;
	}
	#icon(span) {
		const icon = this.#element("span", undefined, "icon");
		if (typeof span.icon === "string" && this.#imageUrl(span.icon)) {
			const image = document.createElement("img");
			image.src = span.icon;
			image.alt = "";
			icon.append(image);
			icon.dataset.logo = "";
		} else icon.append(this.#element("span", undefined, "swatch"));
		icon.setAttribute("aria-hidden", "true");
		return icon;
	}
	#imageUrl(value) {
		try {
			const url = new URL(value, this.ownerDocument.baseURI);
			return (
				["http:", "https:", "blob:"].includes(url.protocol) ||
				value.startsWith("data:image/")
			);
		} catch {
			return false;
		}
	}
	#render() {
		const active = this.shadowRoot.activeElement;
		const restore = active?.closest("[data-row]")?.dataset.id;
		const visible = this.#visible();
		const visibleIds = new Set(visible.map(({ span }) => span.id));
		if (!visibleIds.has(this.#focus)) this.#focus = visible[0]?.span.id ?? null;
		if (!visibleIds.has(this.#selected)) this.#selected = null;
		const old = new Map(this.#rows.map((row) => [row.entry.span.id, row]));
		const container = this.shadowRoot.querySelector("#rows");
		this.shadowRoot
			.querySelector(".panel")
			.setAttribute("aria-label", this.#label("panel"));
		container.setAttribute("aria-label", this.#label("calls"));
		container.querySelector(".ui-trwc__empty")?.remove();
		this.#rows = [];
		for (const entry of this.#entries) {
			const { span, depth } = entry;
			const item = old.get(span.id) ?? this.#makeRow();
			old.delete(span.id);
			item.entry = entry;
			const { row, track, bar } = item;
			row.dataset.row = String(this.#rows.length);
			row.dataset.id = String(span.id);
			row.dataset.kind = span.kind ?? "agent";
			row.dataset.status = span.status ?? "unknown";
			row.setAttribute("aria-level", String(depth + 1));
			const siblings = this.#entries.filter(
				(other) => other.parent === entry.parent,
			);
			row.setAttribute("aria-posinset", String(siblings.indexOf(entry) + 1));
			row.setAttribute("aria-setsize", String(siblings.length));
			const hidden = !visibleIds.has(span.id);
			row.toggleAttribute("data-hidden", hidden);
			if (hidden) row.setAttribute("aria-hidden", "true");
			else row.removeAttribute("aria-hidden");
			row.inert = hidden;
			row.tabIndex = !hidden && span.id === this.#focus ? 0 : -1;
			row.toggleAttribute("data-highlighted", this.#highlighted.has(span.id));
			row.toggleAttribute("data-parent", !!span.children?.length);
			row.toggleAttribute("data-folded", this.#collapsed.has(span.id));
			this.#renderLabel(item);
			bar.dataset.kind = span.kind ?? "agent";
			bar.dataset.status = span.status ?? "unknown";
			for (const mark of track.querySelectorAll(".ui-trwc__mark"))
				mark.remove();
			item.markers = [];
			for (const child of entry.descendants.filter(
				({ span }) => span.kind === "llm" || span.kind === "tool",
			)) {
				const marker = this.#element("span", undefined, "mark");
				marker.classList.add("marker");
				marker.dataset.kind = child.span.kind ?? "agent";
				marker.dataset.status = child.span.status ?? "unknown";
				marker.style.setProperty("--s", this.#number(child.span.start));
				track.insertBefore(marker, item.tag);
				item.markers.push({ marker, child });
			}
			if (container.children[this.#rows.length] !== row)
				container.insertBefore(
					row,
					container.children[this.#rows.length] ?? null,
				);
			this.#rows.push(item);
		}
		for (const { row } of old.values()) row.remove();
		if (!this.#entries.length)
			container.append(this.#element("p", this.#label("empty"), "empty"));
		this.shadowRoot.querySelector(".ui-trwc__heading").textContent =
			this.#trace.title ?? this.#label("title");
		this.shadowRoot.querySelector(".ui-trwc__task").textContent =
			this.#trace.task ?? "";
		this.shadowRoot.querySelector(".ui-trwc__axis span").textContent =
			this.#label("span");
		this.#renderSelection();
		this.#updateTimes();
		this.#renderDetail();
		if (restore !== undefined)
			this.#rows
				.find(({ entry }) => entry.span.id === this.#focus)
				?.row.focus();
	}
	#renderSelection() {
		for (const { row, entry } of this.#rows) {
			const selected =
				this.#selected !== null && entry.span.id === this.#selected;
			row.setAttribute("aria-selected", String(selected));
			row.toggleAttribute("data-open", selected);
		}
	}
	#renderLabel(item) {
		const { entry, label, row } = item,
			{ span, depth } = entry;
		if (!item.text) {
			item.toggle = this.#element("span", undefined, "chev");
			item.icon = this.#icon(span);
			item.iconSource = span.icon;
			item.text = this.#element("span", undefined, "label");
			item.title = this.#element("span", undefined, "title");
			item.title.setAttribute("part", "name");
			item.title.dir = "auto";
			item.text.append(item.title);
			item.metrics = this.#element("span", undefined, "meta");
			item.metrics.classList.add("metrics");
			label.append(item.toggle, item.icon, item.text, item.metrics);
		}
		if (depth) {
			if (!item.guides) {
				item.guides = this.#element("span", undefined, "guides");
				item.guides.setAttribute("aria-hidden", "true");
				label.prepend(item.guides);
			}
			item.guides.style.width = `calc(min(${depth}, var(--ui-trwc-depth)) * var(--ui-trwc-indent))`;
		} else {
			item.guides?.remove();
			item.guides = null;
		}
		const parent = !!span.children?.length,
			folded = this.#collapsed.has(span.id);
		if (parent !== (item.toggle.tagName === "BUTTON")) {
			const toggle = this.#element(
				parent ? "button" : "span",
				undefined,
				"chev",
			);
			item.toggle.replaceWith(toggle);
			item.toggle = toggle;
		}
		const toggle = item.toggle;
		toggle.classList.toggle("toggle", parent);
		toggle.classList.toggle("leaf", !parent);
		if (parent) {
			toggle.type = "button";
			toggle.tabIndex = -1;
			toggle.dataset.fold = "";
			toggle.setAttribute(
				"aria-label",
				`${span.name ?? this.#label("unnamed")} ${this.#label(folded ? "expand" : "collapse")}`,
			);
			toggle.setAttribute("aria-expanded", String(!folded));
			row.setAttribute("aria-expanded", String(!folded));
			if (!toggle.firstChild) toggle.append(this.#svg("chevron"));
		} else {
			toggle.dataset.leaf = "";
			toggle.setAttribute("aria-hidden", "true");
			row.removeAttribute("aria-expanded");
		}
		if (item.iconSource !== span.icon) {
			const icon = this.#icon(span);
			item.icon.replaceWith(icon);
			item.icon = icon;
			item.iconSource = span.icon;
		}
		this.#setText(item.title, span.name ?? this.#label("unnamed"));
		if (span.detail) {
			if (!item.subtitle) {
				item.subtitle = this.#element("span", undefined, "detail");
				item.subtitle.dir = "auto";
				item.text.append(item.subtitle);
			}
			this.#setText(item.subtitle, span.detail);
		} else {
			item.subtitle?.remove();
			item.subtitle = null;
		}
		if (folded && entry.descendants.length) {
			if (!item.more) {
				item.more = this.#element("span", undefined, "more");
				label.insertBefore(item.more, item.metrics);
			}
			this.#setText(item.more, `+${entry.descendants.length}`);
		} else {
			item.more?.remove();
			item.more = null;
		}
		const stateStatus =
			!parent && ["running", "failed"].includes(span.status)
				? span.status
				: null;
		if (stateStatus) {
			if (!item.state) {
				item.state = this.#element("span", undefined, "state");
				label.insertBefore(item.state, item.metrics);
			}
			if (item.state.dataset.status !== stateStatus) {
				const svg = this.#svg(stateStatus === "running" ? "spinner" : "error");
				if (stateStatus === "running") svg.classList.add("ui-trwc__spin");
				item.state.replaceChildren(svg);
				item.state.dataset.status = stateStatus;
			}
		} else {
			item.state?.remove();
			item.state = null;
		}
	}

	#makeRow() {
		const row = this.#element("div", undefined, "row");
		row.setAttribute("part", "row");
		row.classList.add("row");
		row.setAttribute("role", "treeitem");
		const label = this.#element("div", undefined, "name");
		label.classList.add("label");
		const track = this.#element("div", undefined, "track");
		track.setAttribute("part", "track");
		track.classList.add("track");
		track.setAttribute("aria-hidden", "true");
		const bar = this.#element("span", undefined, "bar");
		bar.setAttribute("part", "bar");
		bar.classList.add("bar");
		bar.dataset.bar = "";
		bar.style.animationDelay = "60ms";
		const tag = this.#element("span", undefined, "tag");
		track.append(bar, tag);
		row.append(label, track);
		return { row, label, track, bar, tag };
	}
	#tickLabel(value, shortStep) {
		return value === 0
			? shortStep
				? "0ms"
				: "0s"
			: value < 1000
				? `${value}ms`
				: this.#time(value).replace(".0s", "s");
	}

	#measureAxis() {
		const layer = this.shadowRoot.querySelector(".ui-trwc__layer");
		const probe = this.shadowRoot.querySelector(".ui-trwc__measure");
		const style = getComputedStyle(probe);
		// These tabular glyph measurements are reused as the live clock advances.
		this.#axisMetrics = {
			width: layer.getBoundingClientRect().width,
			inset: Number.parseFloat(style.left) || 6,
			gap: Math.max(6, Number.parseFloat(style.fontSize) / 3),
			glyphs: new Map(
				Array.from(probe.children, (glyph) => [
					glyph.textContent,
					glyph.getBoundingClientRect().width,
				]),
			),
		};
		this.#renderTicks();
	}

	#readableStep(range, baseStep, shortStep) {
		const metrics = this.#axisMetrics;
		if (!metrics?.width) return baseStep;
		for (let decade = 1; ; decade *= 10) {
			for (const multiple of [1, 2, 3, 5]) {
				const step = baseStep * multiple * decade;
				if (step >= range) return step;
				if (range / step > 100) continue;
				let right = -metrics.gap;
				let fits = true;
				for (let value = 0; value < range; value += step) {
					const left = (value / range) * metrics.width + metrics.inset;
					const width = Array.from(this.#tickLabel(value, shortStep)).reduce(
						(sum, glyph) => sum + (metrics.glyphs.get(glyph) ?? 0),
						0,
					);
					if (left < right + metrics.gap || left + width + 2 > metrics.width) {
						fits = false;
						break;
					}
					right = left + width;
				}
				if (fits) return step;
			}
		}
	}

	#renderTicks() {
		if (!this.#axisScale) return;
		const { range, step: baseStep, shortStep, explicitStep } = this.#axisScale;
		const step = explicitStep || this.#readableStep(range, baseStep, shortStep);
		const layer = this.shadowRoot.querySelector(".ui-trwc__layer");
		layer.toggleAttribute("data-explicit-step", !!explicitStep);
		const signature = `${range}/${step}`;
		const unit = shortStep ? "ms" : "s";
		if (layer.dataset.ticks === signature && layer.dataset.tickUnit === unit)
			return;
		layer.dataset.ticks = signature;
		layer.dataset.tickUnit = unit;
		const now =
			layer.querySelector(".ui-trwc__now") ??
			this.#element("span", undefined, "now");
		layer.replaceChildren();
		for (let value = 0; value < range && value / step < 100; value += step) {
			const tick = this.#element("span", undefined, "tick");
			tick.setAttribute("part", "tick-line");
			tick.style.setProperty("--v", value);
			tick.toggleAttribute("data-zero", value === 0);
			const label = this.#element("span", this.#tickLabel(value, shortStep));
			label.setAttribute("part", "tick");
			tick.append(label);
			layer.append(tick);
		}
		layer.append(now);
	}

	#updateTimes() {
		const latestEnd = this.#entries.reduce((latest, { span }) => {
			const duration = this.#duration(span);
			return duration === undefined
				? latest
				: Math.max(latest ?? 0, this.#number(span.start) + duration);
		}, undefined);
		const max = latestEnd ?? 0;
		const explicitRange = this.#number(this.#trace.range);
		const explicitStep = this.#number(this.#trace.tickInterval);
		const shortStep =
			!explicitRange && !explicitStep && latestEnd !== undefined && max < 1000
				? [1, 2, 5, 10, 25, 50, 100, 250].find((tick) => tick * 4 >= max)
				: undefined;
		const range =
			explicitRange ||
			(shortStep
				? shortStep * 4
				: Math.max(10000, Math.ceil(max / 10000) * 10000));
		const step =
			explicitStep ||
			shortStep ||
			(range <= 10000
				? 2000
				: range <= 30000
					? 5000
					: range <= 60000
						? 10000
						: 20000);
		const panel = this.shadowRoot.querySelector(".panel");
		panel.style.setProperty("--ui-trwc-range", range);
		panel.style.setProperty(
			"--ui-trwc-at",
			Number.isFinite(this.#trace.now) ? this.#trace.now : this.#now(),
		);
		const live = this.#entries.some(({ span }) => span.status === "running");
		panel.toggleAttribute("data-live", live);
		const status = this.shadowRoot.querySelector("#status");
		status.dataset.status = this.#trace.root?.status ?? "unknown";
		let statusText = status.querySelector(".status-text");
		if (!statusText) {
			statusText = document.createElement("span");
			statusText.className = "status-text";
			status.append(statusText);
		}
		this.#setText(
			statusText,
			this.#label(live ? "live" : (this.#trace.root?.status ?? "unknown")),
		);
		const pulse = status.querySelector(".ui-trwc__pulse");
		if (live && !pulse)
			status.prepend(this.#element("span", undefined, "pulse"));
		else if (!live) pulse?.remove();
		this.#updateStats(max, live);
		const layer = this.shadowRoot.querySelector(".ui-trwc__layer");
		const previousScale = this.#axisScale;
		if (
			!previousScale ||
			previousScale.range !== range ||
			previousScale.step !== step ||
			previousScale.shortStep !== shortStep ||
			previousScale.explicitStep !== explicitStep
		) {
			this.#axisScale = { range, step, shortStep, explicitStep };
			this.#renderTicks();
		}
		layer.querySelector(".ui-trwc__now").hidden =
			!live || (this.#providedMetrics && !this.#hasClock);
		const slowest = this.#providedMetrics
			? undefined
			: this.#entries
					.filter(
						({ span: call }) =>
							call.status === "done" && ["llm", "tool"].includes(call.kind),
					)
					.sort(
						(a, b) =>
							this.#end(b.span) -
							this.#number(b.span.start) -
							(this.#end(a.span) - this.#number(a.span.start)),
					)[0];
		for (const item of this.#rows) {
			const { entry, row, bar, tag, metrics } = item;
			const { span } = entry;
			const start = this.#number(span.start),
				duration = this.#duration(span),
				cost = this.#displayCost(entry);
			for (const element of [bar, tag]) {
				element.style.setProperty("--s", start);
				element.style.setProperty("--d", duration ?? 0);
			}
			const timeText = duration === undefined ? "" : this.#time(duration);
			const costText = cost === undefined ? "" : this.#money(cost);
			const value = [timeText, costText].filter(Boolean).join(" · ");
			bar.hidden = duration === undefined;
			row.setAttribute(
				"aria-label",
				`${span.name ?? this.#label("unnamed")}, ${this.#label(span.kind)}, ${this.#status(span)}${value ? `, ${value}` : ""}`,
			);

			const slow = span.slow ?? (slowest === entry && duration > 0);
			metrics.hidden = !value && !slow;
			tag.hidden = metrics.hidden;
			for (const container of [tag, metrics]) {
				let amount = container.querySelector(".ui-trwc__amount");
				if (!amount) {
					amount = this.#element("span", undefined, "amount");
					container.append(amount);
				}
				if (container === tag) this.#setText(amount, value);
				else {
					let time = amount.firstChild;
					if (!time || time.nodeType !== Node.TEXT_NODE) {
						time = document.createTextNode("");
						amount.prepend(time);
					}
					if (time.textContent !== timeText) time.textContent = timeText;
					let costLabel = amount.querySelector(".ui-trwc__meta-cost");
					if (costText) {
						if (!costLabel) {
							costLabel = this.#element("span", undefined, "meta-cost");
							amount.append(costLabel);
						}
						this.#setText(costLabel, timeText ? ` · ${costText}` : costText);
					} else costLabel?.remove();
				}
				amount.toggleAttribute("data-live", span.status === "running");
				let badge = container.querySelector(".ui-trwc__slow");
				if (slow && !badge) {
					badge = this.#element("span", this.#label("slow"), "slow");
					if (container === metrics) container.prepend(badge);
					else container.append(badge);
				} else if (!slow) badge?.remove();
			}
			for (const { marker, child } of item.markers ?? []) {
				const markerDuration = this.#duration(child.span);
				marker.hidden = markerDuration === undefined;
				marker.style.setProperty("--d", markerDuration ?? 0);
			}
		}
		this.#positionTags();
		const selected = this.#entries.find(
			({ span }) => span.id === this.#selected,
		);
		const duration = this.shadowRoot.querySelector("#duration");
		const selectedDuration = selected && this.#duration(selected.span);
		if (duration && selectedDuration !== undefined)
			duration.textContent = this.#time(selectedDuration);
	}
	#updateStats(max, live) {
		const stats = this.#trace.stats ?? {};
		const values = this.#providedMetrics
			? stats
			: {
					duration: stats.duration ?? max,
					cost: stats.cost ?? this.#total,
					tokens:
						stats.tokens ??
						this.#entries.reduce(
							(sum, { span }) =>
								sum +
								this.#number(span.tokensIn) +
								this.#number(span.tokensOut),
							0,
						),
					llmCalls:
						stats.llmCalls ??
						this.#entries.filter(({ span }) => span.kind === "llm").length,
					toolCalls:
						stats.toolCalls ??
						this.#entries.filter(({ span }) => span.kind === "tool").length,
					errors:
						stats.errors ??
						this.#entries.filter(({ span }) => span.status === "failed").length,
				};
		const totals = this.shadowRoot.querySelector("#totals");
		let previous = null;
		for (const key of [
			"duration",
			"cost",
			"tokens",
			"llmCalls",
			"toolCalls",
			"errors",
		]) {
			let item = totals.querySelector(`[data-stat=${key}]`);
			const value = values[key];
			if (this.#providedMetrics && !Number.isFinite(value)) {
				item?.remove();
				continue;
			}
			if (!item) {
				item = this.#element("div", undefined, "stat");
				item.dataset.stat = key;
				const dd = this.#element("dd");
				dd.append(this.#element("span", undefined, "amount"));
				item.append(this.#element("dt"), dd);
				totals.insertBefore(
					item,
					previous ? previous.nextElementSibling : totals.firstElementChild,
				);
			}
			previous = item;
			this.#setText(item.querySelector("dt"), this.#label(key));
			const amount = item.querySelector(".ui-trwc__amount");
			const formatted =
				key === "duration"
					? this.#time(value)
					: key === "cost"
						? this.#money(value)
						: key === "tokens"
							? this.#tokens(value)
							: String(value);
			this.#setText(amount, formatted);
			amount.toggleAttribute(
				"data-live",
				live && ["duration", "cost", "tokens"].includes(key),
			);
			if (key === "errors" && value > 0) item.dataset.kind = "failed";
			else delete item.dataset.kind;
		}
		totals.hidden = !totals.childElementCount;
	}
	#setText(element, text) {
		if (element.textContent !== text) element.textContent = text;
	}
	#positionTags() {
		const range = Number(
			this.shadowRoot
				.querySelector(".panel")
				.style.getPropertyValue("--ui-trwc-range"),
		);
		for (const { entry, tag, track } of this.#rows) {
			const duration = this.#duration(entry.span);
			if (duration === undefined) {
				tag.dataset.side = "untimed";
				continue;
			}
			const start = this.#number(entry.span.start),
				end = start + duration,
				width = track.clientWidth;
			tag.dataset.side =
				entry.span.tagSide ??
				(((range - end) / range) * width > tag.offsetWidth + 6
					? "after"
					: ((end - start) / range) * width > tag.offsetWidth + 6
						? "inside"
						: "before");
		}
	}
	#renderDetail() {
		const detail = this.shadowRoot.querySelector("#detail");
		const entry = this.#externalDetail
			? undefined
			: this.#entries.find(({ span }) => span.id === this.#selected);
		if (!this.#externalDetail && !entry && this.#closeTimer) return;
		clearTimeout(this.#closeTimer);
		this.#closeTimer = undefined;
		detail.removeAttribute("data-closing");
		detail.hidden = !entry;
		if (!entry) {
			detail.replaceChildren();
			delete detail.dataset.spanId;
			return;
		}
		const { span } = entry;
		detail.dataset.spanId = String(span.id);
		detail.dataset.kind = span.kind ?? "agent";
		detail.dataset.status = span.status ?? "unknown";
		detail.setAttribute(
			"aria-label",
			`${span.name ?? this.#label("unnamed")} ${this.#label("details")}`,
		);
		const closeWasFocused =
			this.shadowRoot.activeElement?.matches("[data-close]");
		detail.replaceChildren();
		const head = this.#element("div", undefined, "pop-head");
		const who = this.#element("span", undefined, "pop-who");
		who.append(
			this.#element("span", span.name ?? this.#label("unnamed"), "pop-name"),
			this.#element(
				"span",
				`${this.#label(span.kind)}${span.detail ? ` · ${span.detail}` : ""}`,
				"pop-kind",
			),
		);
		const pill = this.#element("span", this.#status(span), "pill");
		pill.dataset.status = span.status ?? "unknown";
		const close = this.#element("button", undefined, "close");
		close.classList.add("close");
		close.type = "button";
		close.dataset.close = "";
		close.setAttribute("aria-label", this.#label("close"));
		close.append(this.#svg("close", 14));
		head.append(this.#icon(span), who, pill, close);
		const dl = this.#element("dl", undefined, "pop-stats");
		const values = [];
		const duration = this.#duration(span);
		if (duration !== undefined) values.push(["duration", this.#time(duration)]);
		if (!this.#providedMetrics || Number.isFinite(span.start))
			values.push(["start", `+${this.#time(this.#number(span.start))}`]);
		const cost = this.#displayCost(entry);
		const totalCost = this.#providedMetrics ? cost : this.#cost(entry);
		const ownCost =
			!this.#providedMetrics || Number.isFinite(span.cost)
				? this.#number(span.cost)
				: undefined;
		if (cost !== undefined) values.push(["cost", this.#detailMoney(cost)]);
		if (
			span.children?.length &&
			this.#trace.costBreakdown !== false &&
			totalCost !== undefined &&
			ownCost !== undefined &&
			totalCost !== ownCost
		)
			values.push(
				["ownCost", this.#detailMoney(ownCost)],
				["totalCost", this.#detailMoney(totalCost)],
			);
		if (
			this.#providedMetrics
				? Number.isFinite(span.tokensIn)
				: span.tokensIn !== undefined
		)
			values.push(["tokensIn", this.#tokens(this.#number(span.tokensIn))]);
		if (
			this.#providedMetrics
				? Number.isFinite(span.tokensOut)
				: span.tokensOut !== undefined
		)
			values.push(["tokensOut", this.#tokens(this.#number(span.tokensOut))]);
		for (const [key, value] of values) {
			const stat = this.#element("div"),
				dd = this.#element("dd", value);
			if (key === "duration") dd.id = "duration";
			stat.append(this.#element("dt", this.#label(key)), dd);
			dl.append(stat);
		}
		detail.append(head);
		if (values.length) detail.append(dl);
		if (span.error !== undefined) {
			const error = this.#element("div", undefined, "pop-error");
			error.append(
				this.#svg("error"),
				this.#element("span", this.#text(span.error), "pop-error-text"),
			);
			detail.append(error);
		}
		for (const key of ["input", "output"])
			if (span[key] !== undefined) {
				const block = this.#element("div", undefined, "pop-io"),
					content = this.#element("p", this.#text(span[key]));
				content.dir = "auto";
				block.append(this.#element("span", this.#label(key)), content);
				detail.append(block);
			}
		this.#positionDetail();
		if (closeWasFocused) close.focus();
	}
	#text(value) {
		if (typeof value === "string") return value;
		try {
			return JSON.stringify(value, null, 2);
		} catch {
			return this.#label("circular");
		}
	}
	#positionDetail() {
		const detail = this.shadowRoot.querySelector("#detail");
		if (detail.hidden) return;
		const item = this.#rows.find(
			({ entry }) => entry.span.id === this.#selected,
		);
		if (!item) return;
		const body = this.shadowRoot.querySelector(".ui-trwc__body"),
			bodyRect = body.getBoundingClientRect(),
			rowRect = item.row.getBoundingClientRect();
		const scale = bodyRect.width / body.offsetWidth || 1;
		const barRect = item.bar.getBoundingClientRect();
		const anchor = (barRect.left - bodyRect.left) / scale;
		detail.style.left = `${Math.max(8, Math.min(body.offsetWidth - detail.offsetWidth - 8, anchor))}px`;
		const below = (rowRect.bottom - bodyRect.top) / scale + 6;
		const rawAbove =
			(rowRect.top - bodyRect.top) / scale - detail.offsetHeight - 6;
		const rowsRect = this.shadowRoot
			.querySelector("#rows")
			.getBoundingClientRect();
		const gridStart = (rowsRect.top - bodyRect.top) / scale + 4;
		const rowHeight = item.row.offsetHeight;
		const snapped =
			gridStart + Math.floor((rawAbove - gridStart) / rowHeight) * rowHeight;
		const above = snapped >= gridStart ? snapped : rawAbove;
		const side =
			below + detail.offsetHeight > body.offsetHeight + 24 && above > 0
				? "above"
				: "below";
		detail.dataset.side = side;
		detail.style.top = `${side === "above" ? above : below}px`;
	}
	#emit(name, entry, extra = {}) {
		this.dispatchEvent(
			new CustomEvent(name, {
				detail: { id: entry.span.id, span: entry.span, ...extra },
				bubbles: true,
				composed: true,
			}),
		);
	}
	#fold(entry, collapsed) {
		if (collapsed) this.#collapsed.add(entry.span.id);
		else this.#collapsed.delete(entry.span.id);
		this.#focus = entry.span.id;
		this.#render();
		this.#emit("span-toggle", entry, { expanded: !collapsed });
	}
	#select(entry) {
		if (this.#selected === entry.span.id) {
			this.#closeDetail();
			return;
		}
		clearTimeout(this.#closeTimer);
		this.#closeTimer = undefined;
		this.#selected = entry.span.id;
		this.#render();
		this.#emit("span-select", entry, { selected: true });
	}
	#click(event) {
		if (event.target.closest("[data-close]")) {
			this.#closeDetail();
			return;
		}
		const row = event.target.closest("[data-row]");
		if (!row) return;
		const item = this.#rows[Number(row.dataset.row)];
		const { entry } = item;
		this.#focusRow(item);
		if (event.target.closest("[data-fold]"))
			this.#fold(entry, !this.#collapsed.has(entry.span.id));
		else this.#select(entry);
	}
	#closeDetail(restore = true) {
		const id = this.#selected,
			entry = this.#entries.find(({ span }) => span.id === id);
		if (!entry) return;
		this.#selected = null;
		const detail = this.shadowRoot.querySelector("#detail");
		const finish = () => {
			this.#closeTimer = undefined;
			detail.hidden = true;
			detail.removeAttribute("data-closing");
			detail.replaceChildren();
			delete detail.dataset.spanId;
		};
		if (
			this.#externalDetail ||
			this.ownerDocument.defaultView.matchMedia(
				"(prefers-reduced-motion: reduce)",
			).matches
		)
			finish();
		else {
			detail.dataset.closing = "";
			this.#closeTimer = setTimeout(finish, 160);
		}
		this.#renderSelection();
		if (restore) {
			const selectedRow = this.#rows.find(
				({ entry: candidate }) => candidate.span.id === id,
			);
			if (selectedRow) this.#focusRow(selectedRow);
		}
		this.#emit("span-select", entry, { selected: false });
	}

	#key(event) {
		const row = event.target.closest("[data-row]");
		if (event.key === "Escape" && this.#selected !== null) {
			event.preventDefault();
			this.#closeDetail(this.#externalDetail || !row);
			return;
		}
		if (!row) return;
		const visible = this.#rows.filter(
			(item) => !item.row.hasAttribute("data-hidden"),
		);
		const index = visible.findIndex((item) => item.row === row),
			{ entry } = visible[index];
		this.#focus = entry.span.id;
		let next = index;
		switch (event.key) {
			case "ArrowDown":
				next = Math.min(visible.length - 1, index + 1);
				break;
			case "ArrowUp":
				next = Math.max(0, index - 1);
				break;
			case "Home":
				next = 0;
				break;
			case "End":
				next = visible.length - 1;
				break;
			case "ArrowRight":
				if (!entry.span.children?.length) return;
				if (this.#collapsed.has(entry.span.id)) {
					event.preventDefault();
					this.#fold(entry, false);
					return;
				}
				next = index + 1;
				break;
			case "ArrowLeft":
				if (
					!this.#collapsed.has(entry.span.id) &&
					entry.span.children?.length
				) {
					event.preventDefault();
					this.#fold(entry, true);
					return;
				}
				if (entry.parent)
					next = visible.findIndex((item) => item.entry === entry.parent);
				break;
			case "Enter":
			case " ":
				event.preventDefault();
				if (event.target.closest("[data-fold]"))
					this.#fold(entry, !this.#collapsed.has(entry.span.id));
				else this.#select(entry);
				return;
			default:
				return;
		}
		event.preventDefault();
		const target = visible[next];
		if (target) this.#focusRow(target);
	}
	#focusRow(target) {
		const previous = this.#focus;
		const id = target.entry.span.id;
		this.#focus = id;
		target.row.focus();
		if (this.shadowRoot.activeElement !== target.row) {
			if (this.#focus === id) this.#focus = previous;
			return false;
		}
		for (const item of this.#rows)
			item.row.tabIndex = item.row === target.row ? 0 : -1;
		return true;
	}
}

customElements.define("paui-trace-waterfall", PauiTraceWaterfall);
