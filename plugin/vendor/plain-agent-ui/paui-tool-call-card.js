// Generated from src/affika-tool-call-card.js. Run bun run build:distribution.
/** Tool call presentation. slot="result" supplies host-owned result markup. */
export const toolCallStyles = `:host { display:block; min-width:0; }
[hidden] { display:none !important; }
/* Colors and motion as variables – override them on .ui-tclc / .ui-tclc-group */
.ui-tclc,
.ui-tclc-group {
	--ui-tclc-card: light-dark(#ffffff, #1c1c1e);
	--ui-tclc-surface: var(--_tclc-surface, var(--aui-surface, var(--ui-tclc-card)));
	--ui-tclc-strong: var(--_tclc-ink, light-dark(var(--aui-ink, #000000), var(--aui-ink, #ffffff)));
	--ui-tclc-ink: var(--_tclc-ink, light-dark(var(--aui-ink, rgba(0, 0, 0, 0.88)), var(--aui-ink, rgba(255, 255, 255, 0.9))));
	--ui-tclc-text: var(--_tclc-muted, light-dark(var(--aui-muted, rgba(0, 0, 0, 0.61)), var(--aui-muted, rgba(255, 255, 255, 0.62))));
	--ui-tclc-muted: var(--_tclc-muted, light-dark(var(--aui-muted, rgba(0, 0, 0, 0.45)), var(--aui-muted, rgba(255, 255, 255, 0.46))));
	--ui-tclc-faint: light-dark(var(--aui-placeholder, rgba(0, 0, 0, 0.27)), var(--aui-placeholder, rgba(255, 255, 255, 0.3)));
	--ui-tclc-icon: var(--_tclc-muted, light-dark(var(--aui-muted, rgba(0, 0, 0, 0.447)), var(--aui-muted, rgba(255, 255, 255, 0.5))));
	--ui-tclc-line: var(--_tclc-border, light-dark(var(--aui-border, rgba(0, 0, 0, 0.06)), var(--aui-border, rgba(255, 255, 255, 0.08))));
	--ui-tclc-wash: var(--_tclc-subtle, light-dark(var(--aui-subtle, rgba(0, 0, 0, 0.03)), var(--aui-subtle, rgba(255, 255, 255, 0.04))));
	--ui-tclc-wash-big: var(--_tclc-subtle, light-dark(var(--aui-subtle, rgba(0, 0, 0, 0.015)), var(--aui-subtle, rgba(255, 255, 255, 0.025))));
	/* The code panel: a 2% black frame, kept opaque so the fade of capped blocks can end on it */
	--ui-tclc-code: var(--_tclc-raised, light-dark(#fafafa, #212123));
	--ui-tclc-accent: var(--_tclc-accent, light-dark(rgba(0, 96, 226, 0.765), var(--aui-blue, #4fb0fe)));
	--ui-tclc-info: var(--_tclc-info, var(--ui-tclc-accent));
	--ui-tclc-success: var(--_tclc-success, var(--ui-tclc-accent));
	--ui-tclc-red: var(--_tclc-danger, light-dark(var(--aui-red, #f04438), var(--aui-danger, #ff8a7a)));
	--ui-tclc-red-bg: var(--_tclc-danger-soft, light-dark(
		color-mix(in srgb, var(--_tclc-danger, var(--aui-red, #f04438)) 4%, transparent),
		color-mix(in srgb, var(--_tclc-danger, var(--aui-red, #ff6b5f)) 7%, transparent)
	));
	--ui-tclc-red-line: light-dark(color-mix(
		in srgb,
		var(--_tclc-danger, var(--aui-red, #f04438)) 14%,
		transparent
	), color-mix(
		in srgb,
		var(--_tclc-danger, var(--aui-red, #ff6b5f)) 18%,
		transparent
	));
	--ui-tclc-key: var(--_tclc-ink, light-dark(rgba(0, 0, 0, 0.88), rgba(255, 255, 255, 0.9)));
	--ui-tclc-str: var(--_tclc-info, light-dark(color-mix(in srgb, var(--aui-cyan, #14b3f0) 90%, transparent), var(--aui-cyan, #5cc6ee)));
	--ui-tclc-num: var(--_tclc-warn, light-dark(var(--aui-warning, #b25e00), var(--aui-orange, #f2a15c)));
	--ui-tclc-lit: var(--_tclc-accent, light-dark(var(--aui-purple, #a651f0), #cfaff5));
	--ui-tclc-shine: light-dark(rgba(255, 255, 255, 0.82), #ffffff);
	/* Strokes are shadows: a 0.5px hairline plus a soft lift */
	--ui-tclc-shadow:
    0 0 0 0.5px var(--_tclc-border, light-dark(rgba(0,0,0,.06),rgba(255,255,255,.1))),
    0 1px 1px -1px light-dark(rgba(0,0,0,.1),transparent),
    0 1px 2px 0 light-dark(rgba(0,0,0,.05),rgba(0,0,0,.4));
	--ui-tclc-focus: var(--_tclc-focus, light-dark(var(--aui-focus, rgba(0, 96, 226, 0.7)), var(--aui-focus, rgba(77, 141, 255, 0.8))));
	--ui-tclc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
	--ui-tclc-mono: var(
		--paui-mono,
		ui-monospace,
		"SF Mono",
		Menlo,
		monospace
	);
	box-sizing: border-box;
	container-type: inline-size;
	min-width: 0;
	color: var(--ui-tclc-ink);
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
	line-height: 20px;
	font-weight: 400;
	-webkit-font-smoothing: antialiased;
}
:host([theme="host"]) :is(.ui-tclc, .ui-tclc-group) {
	--_tclc-surface: var(--paui-surface);
	--_tclc-raised: var(--paui-surface-raised, var(--paui-surface));
	--_tclc-ink: var(--paui-ink);
	--_tclc-muted: var(--paui-muted);
	--_tclc-border: var(--paui-border);
	--_tclc-subtle: var(--paui-subtle);
	--_tclc-accent: var(--paui-accent);
	--_tclc-focus: var(--paui-focus);
	--_tclc-info: var(--paui-info, var(--paui-accent));
	--_tclc-success: var(--paui-success);
	--_tclc-warn: var(--paui-warn);
	--_tclc-danger: var(--paui-danger);
	--_tclc-danger-soft: var(--paui-danger-soft);
}
.ui-tclc *,
.ui-tclc-group * {
	box-sizing: border-box;
}

.ui-tclc {
	position: relative;
	border-radius: var(--paui-radius-lg, 10px);
	background: var(--ui-tclc-surface);
	box-shadow: var(--aui-shadow-card, var(--ui-tclc-shadow));
}
.ui-tclc-sr {
	position: absolute;
	width: 1px;
	height: 1px;
	overflow: hidden;
	clip-path: inset(50%);
	white-space: nowrap;
}

/* Header row: icon, name + summary, status, chevron – everything truncates before it overflows */
.ui-tclc__head {
	all: unset;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	gap: 10px;
	width: 100%;
	min-height: 44px;
	padding: 0 14px;
	border-radius: var(--paui-radius-lg, 10px);
	cursor: pointer;
	transition:
		background-color 160ms ease,
		border-radius 0ms linear 380ms;
}
.ui-tclc__headline { display: contents; }
.ui-tclc[data-has-link] .ui-tclc__headline {
	display: flex;
	align-items: stretch;
}
.ui-tclc[data-has-link] .ui-tclc__head { flex: 1; min-width: 0; }
.ui-tclc__link {
	flex: none;
	min-inline-size: max(2em, var(--paui-control-lg, 32px));
	padding: 0 .35em;
	border: 0;
	border-radius: var(--paui-radius, 7px);
	background: transparent;
	color: var(--ui-tclc-strong);
	font: inherit;
	cursor: pointer;
}
.ui-tclc__link:hover { background: var(--ui-tclc-wash-big); }
:host([theme="host"]) .ui-tclc__head {
	min-height: var(--paui-row-min-height, 44px);
	font-size: var(--paui-row-font-size, inherit);
	padding-inline: var(--paui-row-padding-inline, 14px);
}
:host([theme="host"]) .ui-tclc__name { font-size: var(--paui-row-font-size, 12px); }
:host([theme="host"]) .ui-tclc__status { font-size: var(--paui-row-meta-size, 12px); line-height: 1.35; }
:host([theme="host"]) .ui-tclc__link { font-size: var(--paui-row-meta-size, inherit); }
.ui-tclc[data-open] .ui-tclc__head {
	border-radius: var(--paui-radius-lg, 10px) var(--paui-radius-lg, 10px) 0 0;
	transition: background-color 160ms ease;
}
.ui-tclc__head:focus-visible,
.ui-tclc__link:focus-visible,
.ui-tclc-group__head:focus-visible,
.ui-tclc__copy:focus-visible,
.ui-tclc__more:focus-visible,
.ui-tclc__retry:focus-visible {
	outline: 2px solid var(--ui-tclc-focus);
	outline-offset: 2px;
}
@media (hover: hover) {
	.ui-tclc__head:hover {
		background: var(--ui-tclc-wash-big);
	}
	.ui-tclc__head:hover .ui-tclc__chevron {
		stroke: var(--ui-tclc-ink);
	}
	.ui-tclc-group__head:hover {
		background: var(--ui-tclc-wash);
		color: var(--ui-tclc-ink);
	}
	.ui-tclc__copy:hover {
		background: var(--ui-tclc-wash-big);
		color: var(--ui-tclc-ink);
	}
	.ui-tclc__more:hover {
		color: var(--ui-tclc-ink);
	}
	.ui-tclc__retry:hover {
		background: var(--ui-tclc-wash-big);
	}
}

/* The tool's icon: a plain 16px glyph, no tile */
.ui-tclc__icon {
	display: grid;
	place-items: center;
	flex: none;
	width: 16px;
	height: 16px;
	color: var(--ui-tclc-icon);
}
.ui-tclc__icon svg {
	width: 16px;
	height: 16px;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.4;
	stroke-linecap: round;
	stroke-linejoin: round;
}

.ui-tclc__main {
	display: flex;
	align-items: baseline;
	gap: 8px;
	flex: 1;
	min-width: 0;
}
.ui-tclc__name {
	flex: 0 1 auto;
	max-width: 55%;
	overflow: hidden;
	color: var(--ui-tclc-strong);
	font-family: var(--ui-tclc-mono);
	font-size: 12px;
	font-weight: 500;
	letter-spacing: 0;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.ui-tclc__summary {
	flex: 1 1 0;
	min-width: 0;
	overflow: hidden;
	color: var(--ui-tclc-text);
	text-overflow: ellipsis;
	white-space: nowrap;
}

.ui-tclc__status {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	flex: none;
	color: var(--ui-tclc-muted);
	font-size: 12px;
	line-height: 16px;
	font-variant-numeric: tabular-nums;
	white-space: nowrap;
	animation: ui-tclc-in 360ms var(--ui-tclc-ease) both;
}
.ui-tclc[data-status="error"] .ui-tclc__status {
	color: var(--ui-tclc-red);
	font-weight: 500;
}
.ui-tclc:is([data-status="unobserved"], [data-status="stopped"], [data-status="unconfirmed"]) .ui-tclc__status {
	flex: 0 1 auto;
	flex-wrap: wrap;
	justify-content: end;
	max-inline-size: 45%;
	color: var(--ui-tclc-text);
	text-align: end;
	white-space: normal;
	overflow-wrap: anywhere;
}
.ui-tclc[data-status="unconfirmed"] .recorded-status { color: var(--ui-tclc-num); }

.ui-tclc__status > svg {
	width: 14px;
	height: 14px;
	flex: none;
	fill: none;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.ui-tclc__spinner circle {
	stroke: var(--ui-tclc-line);
	stroke-width: 1.6;
}
.ui-tclc__spinner path {
	stroke: var(--ui-tclc-info);
	stroke-width: 1.6;
}
.ui-tclc__spinner {
	animation: ui-tclc-spin 800ms linear infinite;
}
/* Done: a solid dot whose white check draws itself */
.ui-tclc__ok {
	animation: ui-tclc-pop 460ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.ui-tclc__ok circle {
	fill: var(--ui-tclc-success);
}
.ui-tclc__ok path {
	stroke: #fff;
	stroke-width: 1.5;
	stroke-dasharray: 1;
	stroke-dashoffset: 1;
	animation: ui-tclc-draw 360ms var(--ui-tclc-ease) 160ms forwards;
}
.ui-tclc__err circle {
	fill: var(--ui-tclc-red);
}
.ui-tclc__err path {
	stroke: #fff;
	stroke-width: 1.6;
	stroke-linecap: round;
}

.ui-tclc__chevron {
	flex: none;
	width: 12px;
	height: 12px;
	fill: none;
	stroke: var(--ui-tclc-icon);
	stroke-width: 1.2;
	stroke-linecap: round;
	stroke-linejoin: round;
	transition:
		transform 360ms var(--ui-tclc-ease),
		stroke 160ms ease;
}
.ui-tclc[data-open] .ui-tclc__head .ui-tclc__chevron,
.ui-tclc-group[data-open] > .ui-tclc-group__head .ui-tclc__chevron {
	transform: rotate(180deg);
}

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tclc__body {
	display: grid;
	grid-template-rows: 0fr;
	opacity: 0;
	transition:
		grid-template-rows 380ms var(--ui-tclc-ease),
		opacity 240ms ease;
}
.ui-tclc[data-open] > .ui-tclc__body,
.ui-tclc-group[data-open] > .ui-tclc__body {
	grid-template-rows: 1fr;
	opacity: 1;
}
.ui-tclc__clip {
	min-height: 0;
	overflow: hidden;
}
.ui-tclc__sections {
	display: grid;
	gap: 14px;
	padding: 12px 14px 14px;
	border-top: 0.5px solid var(--ui-tclc-line);
}

.ui-tclc__section {
	display: grid;
	gap: 6px;
	min-width: 0;
}
.ui-tclc__result-content {
	display: block;
	overflow-x: auto;
	overflow-wrap: anywhere;
}
.ui-tclc__section-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	min-height: 28px;
}
/* Tiny uppercase labels: "ARGUMENTS", "RESULT" */
.ui-tclc__label {
	color: var(--ui-tclc-muted);
	font-size: 10px;
	line-height: 16px;
	font-weight: 500;
	letter-spacing: 0.5px;
	text-transform: uppercase;
}
.ui-tclc__pending {
	margin: 0;
	color: var(--ui-tclc-muted);
	font-size: 12px;
	line-height: 16px;
}

/* Copy: a small white icon button with the card's hairline */
.ui-tclc__copy {
	all: unset;
	position: relative;
	display: grid;
	place-items: center;
	width: 28px;
	height: 28px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 1px);
	background: var(--ui-tclc-surface);
	box-shadow: var(--ui-tclc-shadow);
	color: var(--ui-tclc-icon);
	cursor: pointer;
	transition:
		background-color 160ms ease,
		color 160ms ease;
}
.ui-tclc__copy svg {
	position: absolute;
	width: 16px;
	height: 16px;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.4;
	stroke-linecap: round;
	stroke-linejoin: round;
	transition:
		opacity 200ms ease,
		transform 320ms var(--ui-tclc-ease),
		filter 200ms ease;
}
.ui-tclc__copy-icon rect {
	fill: currentColor;
	stroke: none;
}
.ui-tclc__copy-done {
	opacity: 0;
	transform: scale(0.6);
	filter: blur(2px);
	stroke-width: 1.7;
}
.ui-tclc__copy[data-copied] {
	color: var(--ui-tclc-accent);
}
.ui-tclc__copy[data-copied] .ui-tclc__copy-icon {
	opacity: 0;
	transform: scale(0.6);
	filter: blur(2px);
}
.ui-tclc__copy[data-copied] .ui-tclc__copy-done {
	opacity: 1;
	transform: none;
	filter: none;
}

/* Code: a faint panel with a 0.5px frame; wraps instead of scrolling sideways, capped blocks fade out */
.ui-tclc__code {
	position: relative;
	margin: 0;
	padding: 10px 12px;
	overflow: hidden;
	border-radius: calc(var(--paui-radius-sm, 5px) + 3px);
	background: var(--ui-tclc-code);
	box-shadow: inset 0 0 0 0.5px var(--ui-tclc-line);
	color: var(--ui-tclc-muted);
	font-family: var(--ui-tclc-mono);
	font-size: 12px;
	line-height: 20px;
	white-space: pre-wrap;
	overflow-wrap: anywhere;
	tab-size: 2;
	transition: max-height 420ms var(--ui-tclc-ease);
}
.ui-tclc__code code {
	display: block;
	font: inherit;
}
.ui-tclc__code::after {
	content: "";
	position: absolute;
	left: 0.5px;
	right: 0.5px;
	bottom: 0.5px;
	height: 56px;
	border-radius: 0 0 calc(var(--paui-radius-sm, 5px) + 2.5px)
		calc(var(--paui-radius-sm, 5px) + 2.5px);
	background: linear-gradient(to bottom, transparent, var(--ui-tclc-code));
	opacity: 0;
	transition: opacity 240ms ease;
	pointer-events: none;
}
.ui-tclc__code[data-capped]::after {
	opacity: 1;
}
.ui-tclc__code[data-scroll] {
	overflow-y: auto;
	overscroll-behavior: contain;
}
.ui-tclc__t-key {
	color: var(--ui-tclc-key);
}
.ui-tclc__t-str {
	color: var(--ui-tclc-str);
}
.ui-tclc__t-num {
	color: var(--ui-tclc-num);
}
.ui-tclc__t-lit {
	color: var(--ui-tclc-lit);
}

.ui-tclc__more {
	all: unset;
	justify-self: start;
	padding: 2px 4px;
	margin-left: -4px;
	border-radius: 6px;
	color: var(--ui-tclc-text);
	font-size: 12px;
	line-height: 16px;
	font-weight: 500;
	cursor: pointer;
	transition: color 160ms ease;
}

/* Error: the message on a faint red panel and an optional white Retry button */
.ui-tclc__error {
	display: flex;
	align-items: center;
	gap: 8px;
	min-height: 44px;
	padding: 8px 8px 8px 12px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 3px);
	background: var(--ui-tclc-red-bg);
	box-shadow: inset 0 0 0 0.5px var(--ui-tclc-red-line);
}
.ui-tclc__error > .ui-tclc__err {
	flex: none;
	align-self: flex-start;
	width: 16px;
	height: 16px;
	margin-top: 6px;
}
.ui-tclc__error-text {
	flex: 1;
	min-width: 0;
	/* A stack trace stops at 10 lines and scrolls, so Retry and the arguments stay close */
	max-height: 200px;
	margin: 0;
	overflow-y: auto;
	overscroll-behavior: contain;
	white-space: pre-line;
	color: var(--ui-tclc-red);
	font-size: 13px;
	line-height: 20px;
	overflow-wrap: anywhere;
}
.ui-tclc__retry {
	all: unset;
	box-sizing: border-box;
	display: inline-flex;
	align-items: center;
	gap: 6px;
	flex: none;
	height: 28px;
	padding: 0 10px 0 6px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 1px);
	background: var(--ui-tclc-surface);
	box-shadow: var(--ui-tclc-shadow);
	color: var(--ui-tclc-strong);
	font-size: 13px;
	line-height: 20px;
	font-weight: 500;
	cursor: pointer;
	transition: background-color 160ms ease;
}
.ui-tclc__retry svg {
	width: 16px;
	height: 16px;
	fill: none;
	stroke: var(--ui-tclc-icon);
	stroke-width: 1.5;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.ui-tclc__retry:active svg {
	transform: rotate(-60deg);
	transition: transform 200ms var(--ui-tclc-ease);
}

/* Group: one quiet line with the tool icons stacked on small white tiles, the cards below */
.ui-tclc-group {
	display: grid;
}
.ui-tclc-group__head {
	all: unset;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	gap: 8px;
	justify-self: start;
	max-width: 100%;
	min-height: 32px;
	margin-left: -6px;
	padding: 4px 10px 4px 6px;
	border-radius: calc(var(--paui-radius, 7px) + 1px);
	color: var(--ui-tclc-ink);
	cursor: pointer;
	transition:
		background-color 160ms ease,
		color 160ms ease;
}
.ui-tclc-group__stack {
	display: flex;
	flex: none;
	padding: 0.5px;
}
.ui-tclc-group__stack .ui-tclc__icon {
	width: 22px;
	height: 22px;
	border-radius: 6px;
	background: var(--ui-tclc-card);
	box-shadow: var(--ui-tclc-shadow);
	animation: ui-tclc-pop 420ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__stack .ui-tclc__icon + .ui-tclc__icon {
	margin-left: -4px;
}
.ui-tclc-group__stack .ui-tclc__icon svg {
	width: 12px;
	height: 12px;
	stroke-width: 1.5;
}
.ui-tclc-group__title {
	display: flex;
	align-items: baseline;
	gap: 6px;
	min-width: 0;
	white-space: nowrap;
	animation: ui-tclc-in 360ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__label {
	position: relative;
	min-width: 0;
	overflow: hidden;
	text-overflow: ellipsis;
	color: inherit;
	font-weight: 500;
}
.ui-tclc-group__label.ui-tclc__shine {
	color: var(--ui-tclc-muted);
}
.ui-tclc-group__failed {
	flex: none;
	color: var(--ui-tclc-red);
}
.ui-tclc-group__time {
	flex: none;
	color: var(--ui-tclc-faint);
	font-variant-numeric: tabular-nums;
}
.ui-tclc-group__list {
	display: grid;
	gap: 8px;
	padding: 6px 0 2px;
}

.ui-tclc-group__empty {
	margin: 0;
	color: var(--ui-tclc-text);
	overflow-wrap: anywhere;
}

/* A soft light sweeping over "Using tools…" */
.ui-tclc__shine::after {
	content: attr(data-text);
	content: attr(data-text) / "";
	position: absolute;
	inset: 0;
	white-space: nowrap;
	color: transparent;
	background:
		linear-gradient(
			90deg,
			transparent 38%,
			var(--ui-tclc-shine) 50%,
			transparent 62%
		)
		100% 0 / 300% 100% no-repeat;
	-webkit-background-clip: text;
	background-clip: text;
	animation: ui-tclc-sweep 1.8s linear infinite;
	pointer-events: none;
}

@keyframes ui-tclc-in {
	from {
		opacity: 0;
		transform: translateY(3px);
		filter: blur(2px);
	}
	to {
		opacity: 1;
		transform: none;
		filter: none;
	}
}
@keyframes ui-tclc-pop {
	from {
		opacity: 0;
		transform: scale(0.6);
	}
	to {
		opacity: 1;
		transform: none;
	}
}
@keyframes ui-tclc-spin {
	to {
		transform: rotate(360deg);
	}
}
@keyframes ui-tclc-draw {
	to {
		stroke-dashoffset: 0;
	}
}
@keyframes ui-tclc-sweep {
	from {
		background-position: 100% 0;
	}
	to {
		background-position: 0% 0;
	}
}

/* Narrow (phones): a little less padding, the summary gives way first */
@container (max-width: 360px) {
	.ui-tclc__head {
		gap: 8px;
		padding: 0 12px;
	}
	:host([theme="host"]) .ui-tclc__head {
		padding-inline: var(--paui-row-padding-inline, 12px);
	}
	:host([theme="host"]) .ui-tclc:is([data-has-link], [data-status="stopped"], [data-status="unconfirmed"]) .ui-tclc__head {
		padding-block: .25em;
		line-height: 1.35;
	}
	:host([theme="host"]) .ui-tclc:is([data-has-link], [data-status="stopped"], [data-status="unconfirmed"]) .ui-tclc__main {
		display: grid;
		gap: 0;
	}
	:host([theme="host"]) .ui-tclc:is([data-has-link], [data-status="stopped"], [data-status="unconfirmed"]) :is(.ui-tclc__name, .ui-tclc__summary) {
		max-inline-size: 100%;
		overflow-wrap: anywhere;
		white-space: normal;
	}
	.ui-tclc__sections {
		padding: 12px 12px 12px;
	}
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
	.ui-tclc__head {
		min-height: 52px;
	}
	:host([theme="host"]) .ui-tclc__head {
		min-height: var(--paui-row-min-height, 52px);
	}
}
@media (prefers-reduced-motion: reduce) {
	.ui-tclc *,
	.ui-tclc-group *,
	.ui-tclc *::after,
	.ui-tclc-group *::after {
		animation-duration: 1ms !important;
		animation-delay: 0ms !important;
		animation-iteration-count: 1 !important;
		transition-duration: 1ms !important;
	}
	.ui-tclc__shine::after {
		display: none;
	}
    .ui-tclc__spinner { animation:none !important; animation-duration:1ms !important; }
	.ui-tclc__ok path {
		stroke-dashoffset: 0;
	}
}


.ui-tclc__copy:disabled,.ui-tclc__retry:disabled { cursor:default; }
::slotted(svg[slot="icon"]) { width:16px; height:16px; fill:none; stroke:currentColor; stroke-width:1.4; stroke-linecap:round; stroke-linejoin:round; }
`;

export function toolCallIcon(tool = "", kind = "") {
	const name =
		kind ||
		(/database|crm|데이터|고객/.test(tool)
			? "database"
			: /fetch|page|file|write|파일|저장/.test(tool)
				? "file"
				: /run|code|exec|실행|코드/.test(tool)
					? "terminal"
					: "search");
	const paths = {
		search:
			'<circle cx="7" cy="7" r="4.25"></circle><path d="m10.25 10.25 3 3"></path>',
		file: '<path d="M4 2.75h5l3 3v7.5H4z"></path><path d="M9 2.75v3h3M6 9h4M6 11h3"></path>',
		database:
			'<ellipse cx="8" cy="4" rx="4.75" ry="1.75"></ellipse><path d="M3.25 4v8c0 .97 2.13 1.75 4.75 1.75s4.75-.78 4.75-1.75V4M3.25 8c0 .97 2.13 1.75 4.75 1.75S12.75 8.97 12.75 8"></path>',
		terminal:
			'<rect x="2" y="3" width="12" height="10" rx="2"></rect><path d="m5 6 2 2-2 2m4 0h2"></path>',
	};
	return `<svg viewBox="0 0 16 16" aria-hidden="true">${paths[name] || paths.search}</svg>`;
}

const errorIcon =
	'<svg class="ui-tclc__err" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7"></circle><path d="M8 4.9v3.5M8 10.9v.1"></path></svg>';
const chevron =
	'<svg class="chevron ui-tclc__chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 5.25 6 7.75l2.5-2.5"></path></svg>';
const recordedStatuses = {
	unobserved: [
		"응답 기록 없음",
		"Response unrecorded",
		"이 호출의 응답이 기록되지 않았어요.",
		"No response was recorded for this call.",
	],
	stopped: [
		"중지됨",
		"Stopped",
		"호출이 중지됐어요.",
		"This call was stopped.",
	],
	unconfirmed: [
		"종료 미확인",
		"Unconfirmed",
		"이 호출이 어떻게 끝났는지 확인되지 않았어요.",
		"The outcome of this call is unconfirmed.",
	],
};
function copyButton(field) {
	return `<button type="button" class="ui-tclc__copy" data-copy="${field}"><svg class="copy-glyph ui-tclc__copy-icon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5" rx="2"></rect><path d="M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"></path></svg><svg class="ui-tclc__copy-done" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.4 6.6 11.3 12.5 4.9" pathLength="1"></path></svg></button>`;
}

export class PauiToolCallCard extends HTMLElement {
	static observedAttributes = [
		"data-call-id",
		"tool",
		"status",
		"summary",
		"args",
		"result",
		"error",
		"started-at",
		"duration",
		"recorded",
		"retry",
		"open",
		"args-open",
		"result-expanded",
		"locale",
		"lang",
		"href",
		"icon",
	];
	#timer;
	#startedAt;
	#finishedAt;
	#status;
	#open = false;
	#manual = false;
	#ignoreInitialArgsOpen = false;
	#retryRequest;
	#resizeObserver;
	#copies = new Map();
	#copyFeedbackField;
	#labels = {};
	#resultSlot;

	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this.shadowRoot.innerHTML = `<style>${toolCallStyles}</style>
   <div class="card ui-tclc">
    <span class="state ui-tclc-sr" role="status" aria-live="polite"></span>
    <div class="ui-tclc__headline">
    <button type="button" class="head ui-tclc__head" aria-expanded="false" aria-controls="tool-details">
     <span class="ui-tclc__icon" aria-hidden="true"><slot name="icon"><span class="fallback-icon" style="display:contents"></span></slot></span>
     <span class="ui-tclc__main"><code class="tool ui-tclc__name"></code><span class="summary ui-tclc__summary" dir="auto"><slot></slot></span></span>
     <span class="status ui-tclc__status"><svg class="status-icon" hidden></svg><span class="recorded-status" hidden></span><span class="time ui-tclc__time"></span></span>${chevron}
    </button>
    <button type="button" class="ui-tclc__link" hidden><span aria-hidden="true">↗</span></button>
    </div>
    <div class="body ui-tclc__body" id="tool-details" inert><div class="ui-tclc__clip"><div class="ui-tclc__sections">
     <div class="error-panel ui-tclc__error" hidden>${errorIcon}<p class="error-result ui-tclc__error-text" dir="auto"></p><button type="button" class="retry ui-tclc__retry" hidden><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.75 8a5.25 5.25 0 1 0 1.6-3.77"></path><path d="M2.5 2.5v2.75h2.75"></path></svg><span></span></button></div>
     <div class="ui-tclc__section" data-field="args"><div class="ui-tclc__section-head"><span class="ui-tclc__label"></span>${copyButton("args")}</div><pre class="args ui-tclc__code"><code></code></pre></div>
     <div class="ui-tclc__section" data-field="result"><div class="ui-tclc__section-head"><span class="ui-tclc__label"></span>${copyButton("result")}</div><pre class="result ui-tclc__code" id="tool-result"><code></code></pre><div class="ui-tclc__result-content" part="result-content" hidden><slot name="result"></slot></div><button type="button" class="more ui-tclc__more" aria-expanded="false" aria-controls="tool-result" hidden></button><p class="waiting ui-tclc__pending" hidden></p></div>
    </div></div></div><span role="status" class="feedback ui-tclc-sr"></span>
   </div>`;
		this._head = this.shadowRoot.querySelector(".head");
		this._card = this.shadowRoot.querySelector(".card");
		this._head.addEventListener("click", () => {
			this.open = !this.#open;
		});
		this.shadowRoot
			.querySelector(".ui-tclc__link")
			.addEventListener("click", () => {
				const href = this.getAttribute("href")?.trim();
				if (!href) return;
				this.dispatchEvent(
					new CustomEvent("paui-open-link", {
						detail: { href },
						bubbles: true,
						composed: true,
					}),
				);
			});
		this.shadowRoot.querySelector(".more").addEventListener("click", () => {
			this.resultExpanded = !this.resultExpanded;
		});
		const retry = this.shadowRoot.querySelector(".retry");
		retry.addEventListener("click", () => {
			if (
				this.#retryRequest ||
				this.getAttribute("status") !== "error" ||
				!this.hasAttribute("retry")
			)
				return;
			const request = new CustomEvent("paui-tool-retry", {
				detail: {
					tool: this.getAttribute("tool"),
					callId: this.dataset.callId ?? null,
				},
				bubbles: true,
				composed: true,
				cancelable: true,
			});
			this.#retryRequest = request;
			const accepted = this.dispatchEvent(request);
			// The listener can start the call or reuse this element before returning.
			if (this.#retryRequest !== request) return;
			if (!accepted) this.#retryRequest = undefined;
			if (accepted && this.shadowRoot.activeElement === retry)
				this._head.focus();
			if (this.#retryRequest === request) retry.disabled = true;
		});
		for (const button of this.shadowRoot.querySelectorAll("[data-copy]")) {
			button.addEventListener("click", () => this.#copy(button));
		}
		this.shadowRoot
			.querySelector("slot:not([name])")
			.addEventListener("slotchange", () => this.#summary());
		this.#resultSlot = this.shadowRoot.querySelector('slot[name="result"]');
		this.#resultSlot.addEventListener("slotchange", () => this.#sync());
		this.#resizeObserver = new ResizeObserver(() => this.#capResult());
		let restored = false;
		for (const property of ["open", "resultExpanded"]) {
			if (!Object.hasOwn(this, property)) continue;
			const value = this[property];
			delete this[property];
			if (property === "open")
				this.#ignoreInitialArgsOpen = this.hasAttribute("args-open");
			this[property] = value;
			restored = true;
		}
		if (restored) this.#sync();
	}

	connectedCallback() {
		if (Object.hasOwn(this, "labels")) {
			const labels = this.labels;
			delete this.labels;
			this.#labels = { ...labels };
		}
		this.#resizeObserver.observe(this);
		this.#sync();
	}
	disconnectedCallback() {
		this.#clearTimer();
		this.#resizeObserver.disconnect();
		this.#resetCopy();
	}
	attributeChangedCallback(name, oldValue, newValue) {
		if (oldValue === newValue) return;
		if (name === "data-call-id") {
			this.#retryRequest = undefined;
			this.#startedAt = undefined;
			this.#finishedAt = undefined;
		}
		if (name === "args" || name === "result") this.#resetCopy(name);
		else if (name === "data-call-id" || name === "tool") this.#resetCopy();
		else if (name === "status" && newValue === "error")
			this.#resetCopy("result");
		if (name === "args-open" && this.#ignoreInitialArgsOpen) {
			this.#ignoreInitialArgsOpen = false;
		} else if (name === "open" || name === "args-open") {
			this.#manual = true;
			const open = this.getAttribute(name);
			this.#setOpen(open !== null && open !== "false");
		}
		this.#sync();
	}
	get open() {
		return this.#open;
	}
	get labels() {
		return { ...this.#labels };
	}
	set labels(value) {
		this.#labels = { ...value };
		this.#sync();
	}
	set open(value) {
		this.#manual = true;
		this.#setOpen(Boolean(value));
		this.setAttribute("open", String(Boolean(value)));
	}
	get resultExpanded() {
		return (
			this.hasAttribute("result-expanded") &&
			this.getAttribute("result-expanded") !== "false"
		);
	}
	set resultExpanded(value) {
		if (!value) this.removeAttribute("result-expanded");
		else if (!this.resultExpanded) this.setAttribute("result-expanded", "");
	}
	focus(options) {
		this._head.focus(options);
	}

	#setOpen(value) {
		if (
			!value &&
			(this.shadowRoot
				.querySelector(".body")
				.contains(this.shadowRoot.activeElement) ||
				this.#resultHasFocus())
		)
			this._head.focus();
		this.#open = value;
		this._card.classList.toggle("open", value);
		this._card.toggleAttribute("data-open", value);
		this._head.setAttribute("aria-expanded", String(value));
		this.shadowRoot.querySelector(".body").inert = !value;
	}
	#resultHasFocus() {
		const active = this.getRootNode().activeElement;
		return this.#resultSlot
			.assignedElements({ flatten: true })
			.some((element) => element.contains(active));
	}
	#summary() {
		const summary = this.shadowRoot.querySelector(".summary");
		const text = this.getAttribute("summary");
		const slot = summary.querySelector("slot");
		if (slot.textContent !== (text ?? "")) slot.textContent = text ?? "";
		summary.title =
			text ??
			slot
				.assignedNodes({ flatten: true })
				.map((node) => node.textContent)
				.join("")
				.trim();
	}
	#english() {
		const lang =
			this.getAttribute("locale") ??
			this.closest("[lang]")?.lang ??
			this.getRootNode().host?.closest("[lang]")?.lang;
		return lang?.startsWith("en");
	}
	#sync() {
		const previousFocus = this.shadowRoot.activeElement;
		const rawStatus = this.getAttribute("status");
		const status = rawStatus === "ok" ? "success" : rawStatus || "pending";
		const running = status === "running";
		const failed = status === "error";
		const unobserved = status === "unobserved";
		const hasTextResult = !unobserved && this.hasAttribute("result");
		const hasCustomResult =
			!unobserved &&
			this.#resultSlot.assignedElements({ flatten: true }).length > 0;
		const hasResult = hasTextResult || hasCustomResult;
		if (!hasCustomResult && this.#resultHasFocus()) this._head.focus();
		const english = this.#english();
		const recorded = Object.hasOwn(recordedStatuses, status)
			? recordedStatuses[status]
			: null;
		const tool = this.getAttribute("tool") ?? (english ? "Tool" : "도구");
		const statusChanged = status !== this.#status;
		if (statusChanged) {
			this.#retryRequest = undefined;
			const focus = this.shadowRoot.activeElement;
			if (focus?.closest(".error-panel") && !failed) this._head.focus();
			if (!this.#manual) this.#setOpen(failed);
			this.#status = status;
			this._card.dataset.status = status;
			const glyph = this.shadowRoot.querySelector(".status-icon");
			const next = running
				? '<svg class="status-icon ui-tclc__spinner" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6"></circle><path d="M8 2a6 6 0 0 1 6 6"></path></svg>'
				: failed
					? errorIcon.replace('class="', 'class="status-icon ')
					: status === "success"
						? '<svg class="status-icon ui-tclc__ok" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7"></circle><path d="M5.1 8.2 7.1 10.1 10.9 6" pathLength="1"></path></svg>'
						: '<svg class="status-icon" aria-hidden="true" hidden></svg>';
			glyph.outerHTML = next;
		}
		const name = this.shadowRoot.querySelector(".tool");
		name.textContent = tool;
		name.title = tool;
		const icon = toolCallIcon(tool, this.getAttribute("icon"));
		const fallback = this.shadowRoot.querySelector(".fallback-icon");
		if (fallback.innerHTML !== icon) fallback.innerHTML = icon;
		this.#summary();
		const errorText =
			this.getAttribute("error") ?? this.#pretty("result") ?? "";
		const link = this.shadowRoot.querySelector(".ui-tclc__link");
		const href = this.getAttribute("href")?.trim() ?? "";
		const linkLabel =
			this.#labels.openLink ?? (english ? "Open page" : "페이지 열기");
		link.hidden = !href;
		link.setAttribute("aria-label", linkLabel);
		link.title = linkLabel;
		this._card.toggleAttribute("data-has-link", Boolean(href));
		const statusLabel = recorded
			? (this.#labels[status] ?? recorded[english ? 1 : 0])
			: "";
		const recordedStatus = this.shadowRoot.querySelector(".recorded-status");
		recordedStatus.textContent = recorded
			? statusLabel
			: failed && this.hasAttribute("recorded")
				? english
					? "Failed"
					: "실패"
				: "";
		recordedStatus.hidden = !recordedStatus.textContent;
		this.shadowRoot.querySelector(".state").textContent = recorded
			? `${tool}, ${statusLabel}`
			: english
				? `${tool} ${running ? "running" : failed ? `failed: ${errorText}` : status === "success" ? "finished" : "pending"}`
				: `${tool} ${running ? "실행 중" : failed ? `실패: ${errorText}` : status === "success" ? "완료" : "대기 중"}`;
		const retry = this.shadowRoot.querySelector(".retry");
		retry.hidden = !failed || !this.hasAttribute("retry");
		if (!this.#retryRequest) retry.disabled = false;
		retry.querySelector("span").textContent = english ? "Retry" : "다시 시도";
		this.#renderCode(
			this.shadowRoot.querySelector(".args code"),
			this.#pretty("args"),
		);
		this.shadowRoot.querySelector('[data-field="args"]').hidden =
			!this.hasAttribute("args");
		const result = this.shadowRoot.querySelector(".result");
		this.#renderCode(
			result.querySelector("code"),
			hasTextResult && !hasCustomResult ? this.#pretty("result") : "",
		);
		result.hidden = failed || !hasTextResult || hasCustomResult;
		this.#resultSlot.parentElement.hidden = !hasCustomResult;
		this.shadowRoot.querySelector(".waiting").hidden =
			!(recorded || running) || hasResult;
		this.shadowRoot.querySelector(".waiting").textContent = recorded
			? (this.#labels[`${status}Description`] ?? recorded[english ? 3 : 2])
			: english
				? "Waiting for result…"
				: "결과를 기다리는 중";
		this.shadowRoot.querySelector(".error-panel").hidden = !failed;
		this.shadowRoot.querySelector(".error-result").textContent = failed
			? errorText ||
				(english ? "Tool execution failed." : "도구 실행에 실패했어요.")
			: "";
		this.shadowRoot.querySelector('[data-field="result"]').hidden =
			!hasCustomResult && (failed || !(recorded || running || hasTextResult));
		for (const field of ["args", "result"]) {
			this.shadowRoot.querySelector(
				`[data-field="${field}"] .ui-tclc__label`,
			).textContent = english
				? field === "args"
					? "Arguments"
					: "Result"
				: field === "args"
					? "넘긴 값"
					: "돌아온 결과";
			const copy = this.shadowRoot.querySelector(`[data-copy="${field}"]`);
			copy.hidden =
				field === "result" ? !hasTextResult : !this.hasAttribute(field);
			const label = english
				? `Copy ${field === "args" ? "arguments" : "result"}`
				: field === "args"
					? "인자 복사"
					: "결과 복사";
			copy.setAttribute("aria-label", label);
			copy.title = label;
		}
		if (running && !this.hasAttribute("recorded")) {
			if (statusChanged || this.#startedAt === undefined)
				this.#startedAt = Date.now();
			this.#finishedAt = undefined;
			if (this.isConnected && this.#timer === undefined)
				this.#timer = setInterval(() => this.#updateTime(), 100);
		} else {
			if (this.#startedAt !== undefined) this.#finishedAt ??= Date.now();
			this.#clearTimer();
		}
		this.#updateTime();
		this.#capResult();
		if (previousFocus?.closest("[hidden]")) this._head.focus();
	}
	#pretty(field) {
		const raw = this.getAttribute(field);
		if (raw === null) return "";
		try {
			return JSON.stringify(JSON.parse(raw), null, 2);
		} catch {
			return raw;
		}
	}
	#renderCode(element, text) {
		if (element.textContent === text) return;
		element.replaceChildren();
		let offset = 0;
		const tokens =
			/"(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b|\b(?:true|false|null)\b/g;
		for (const match of text.matchAll(tokens)) {
			element.append(document.createTextNode(text.slice(offset, match.index)));
			const span = document.createElement("span");
			const token = match[0];
			const key =
				token.startsWith('"') &&
				/^\s*:/.test(text.slice(match.index + token.length));
			span.className = `ui-tclc__t-${key ? "key" : token.startsWith('"') ? "str" : /^(true|false|null)$/.test(token) ? "lit" : "num"}`;
			span.textContent = token;
			element.append(span);
			offset = match.index + token.length;
		}
		element.append(document.createTextNode(text.slice(offset)));
	}
	#capResult() {
		const result = this.shadowRoot.querySelector(".result");
		const more = this.shadowRoot.querySelector(".more");
		const long = !result.hidden && result.scrollHeight > 220;
		const expanded = this.resultExpanded;
		result.style.maxHeight = long ? (expanded ? "640px" : "220px") : "";
		result.toggleAttribute("data-capped", long && !expanded);
		result.toggleAttribute("data-scroll", long && expanded);
		more.hidden = !long;
		more.setAttribute("aria-expanded", String(expanded));
		const english = this.#english();
		more.textContent = english
			? expanded
				? "Show less"
				: "Show all"
			: expanded
				? "접기"
				: "전체 보기";
	}
	#updateTime() {
		const element = this.shadowRoot.querySelector(".time");
		const english = this.#english();
		if (this.#status === "error" && !this.hasAttribute("recorded")) {
			element.textContent = english ? "Failed" : "실패";
			return;
		}
		const running = this.#status === "running";
		const start = this.hasAttribute("started-at")
			? Number(this.getAttribute("started-at"))
			: this.#startedAt;
		const rawDuration = this.getAttribute("duration");
		const duration =
			rawDuration !== null
				? rawDuration.trim()
					? Number(rawDuration)
					: NaN
				: this.hasAttribute("recorded") ||
						this.#status === "unobserved" ||
						this.#status === "unconfirmed"
					? NaN
					: (running ? Date.now() : this.#finishedAt) - start;
		element.textContent = Number.isFinite(duration)
			? `${(Math.max(0, duration) / 1000).toFixed(1)}${english ? "s" : "초"}`
			: /^\d+(?:\.\d+)?s$/.test(rawDuration || "")
				? rawDuration
				: "";
	}
	#clearTimer() {
		clearInterval(this.#timer);
		this.#timer = undefined;
	}
	#resetCopy(field) {
		for (const [button, copy] of this.#copies) {
			if (field && button.dataset.copy !== field) continue;
			clearTimeout(copy.timer);
			button.removeAttribute("data-copied");
			this.#copies.delete(button);
		}
		if (
			this.#copyFeedbackField !== undefined &&
			(!field || this.#copyFeedbackField === field)
		) {
			this.shadowRoot.querySelector(".feedback").textContent = "";
			this.#copyFeedbackField = undefined;
		}
	}
	async #copy(button) {
		if (!this.isConnected) return;
		const field = button.dataset.copy;
		const copy = this.#copies.get(button) ?? {};
		const attempt = Symbol();
		copy.latest = attempt;
		this.#copies.set(button, copy);
		let copied = true;
		try {
			await navigator.clipboard.writeText(this.#pretty(field));
		} catch {
			copied = false;
		}
		if (this.#copies.get(button)?.latest !== attempt) return;

		const english = this.#english();
		const feedback = this.shadowRoot.querySelector(".feedback");
		this.#copyFeedbackField = field;
		clearTimeout(copy.timer);
		if (!copied) {
			button.removeAttribute("data-copied");
			feedback.textContent = english
				? "Clipboard unavailable."
				: "클립보드에 접근할 수 없습니다.";
			return;
		}
		feedback.textContent = english ? "Copied." : "복사했습니다.";
		button.setAttribute("data-copied", "");
		copy.timer = setTimeout(() => {
			button.removeAttribute("data-copied");
			copy.timer = undefined;
		}, 1600);
	}
}

customElements.define("paui-tool-call-card", PauiToolCallCard);
