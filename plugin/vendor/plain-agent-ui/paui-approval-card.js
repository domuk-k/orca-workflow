// Generated from src/affika-approval-card.js. Run bun run build:distribution.
/**
 * Approval behavior for a host-owned UI. No DOM, events, or background timers.
 * Pass millisecond timestamps to drive time explicitly; omitted times use Date.now().
 * decide() and tick() return a decision detail once, or null. The host resolves
 * request.status, or sets busy:true then busy:false to permit a failed-send retry.
 * expiresAt is absolute; reviewTimeoutMs pauses while busy, submitted, inactive,
 * or paused by a named source. setActive(false) also clears pause sources.
 */
function createApprovalDecision({ active = true } = {}) {
	let request = null;
	let submitted = false;
	let expired = false;
	let remainingMs = null;
	let lastTick = null;
	let always = false;
	const pauses = new Set();
	const copyRequest = (value) =>
		value
			? { ...value, details: value.details?.map((item) => ({ ...item })) }
			: null;
	const pending = () => (request?.status ?? "pending") === "pending";
	const eligible = () =>
		Boolean(request && pending() && !request.busy && !submitted && !expired);
	const absolute = () => Number.isFinite(request?.expiresAt);

	function advance(now = Date.now()) {
		if (!Number.isFinite(now))
			throw new TypeError("Approval time must be finite");
		if (absolute()) remainingMs = Math.max(0, request.expiresAt - now);
		else if (
			active &&
			lastTick !== null &&
			remainingMs !== null &&
			!pauses.size &&
			eligible()
		)
			remainingMs = Math.max(0, remainingMs - Math.max(0, now - lastTick));
		lastTick = active ? now : null;
		return state();
	}

	function state() {
		return {
			status: request?.status ?? "pending",
			busy: pending() && Boolean(request?.busy || submitted),
			submitted,
			expired,
			remainingMs,
			always,
			paused: !absolute() && pauses.size > 0,
			canDecide: eligible() && remainingMs !== 0,
			needsTick:
				active &&
				pending() &&
				remainingMs !== null &&
				(eligible() || (absolute() && remainingMs > 0)),
		};
	}

	function decide(decision, { now = Date.now(), allowAlways = true } = {}) {
		if (decision !== "approve" && decision !== "deny")
			throw new TypeError("Approval decision must be approve or deny");
		if (!eligible()) return null;
		advance(now);
		const reason =
			remainingMs !== null && remainingMs <= 0 ? "timeout" : "user";
		if (reason === "timeout") {
			decision = "deny";
			expired = true;
		}
		submitted = true;
		return {
			id: request.id,
			decision,
			always:
				allowAlways === true &&
				decision === "approve" &&
				request.allowAlways === true &&
				always,
			reason,
		};
	}

	return {
		get request() {
			return copyRequest(request);
		},
		get state() {
			return state();
		},
		setRequest(value, now = Date.now()) {
			const previous = request;
			const fresh =
				!previous ||
				!value ||
				previous.id !== value.id ||
				previous.expiresAt !== value.expiresAt ||
				previous.reviewTimeoutMs !== value.reviewTimeoutMs;
			advance(now);
			request = copyRequest(value);
			if (fresh) {
				remainingMs = absolute()
					? Math.max(0, request.expiresAt - now)
					: Number.isFinite(request?.reviewTimeoutMs)
						? Math.max(0, request.reviewTimeoutMs)
						: null;
				expired = false;
				always = value?.always === true;
			}
			if (typeof value?.always === "boolean") always = value.always;
			const returningToPending =
				(previous?.status ?? "pending") !== "pending" && pending();
			if (
				fresh ||
				returningToPending ||
				(previous?.busy && value?.busy === false)
			)
				submitted = false;
			lastTick = active ? now : null;
			return state();
		},
		setAlways(value) {
			always = value === true;
			return state();
		},
		setPaused(source, paused, now = Date.now()) {
			advance(now);
			if (paused) pauses.add(source);
			else pauses.delete(source);
			return state();
		},
		setActive(value, now = Date.now()) {
			advance(now);
			active = Boolean(value);
			lastTick = active ? now : null;
			if (!active) pauses.clear();
			return state();
		},
		decide,
		tick(now = Date.now()) {
			advance(now);
			return active && remainingMs !== null && remainingMs <= 0
				? decide("deny", { now })
				: null;
		},
	};
}

/**
 * Host-owned request: { id, title, description?, risk?, details?, status?,
 * expiresAt?, reviewTimeoutMs?, allowAlways?, busy?, always?, locale?, labels?,
 * icon?: "mail", resolvedAt?, resultTime? }. Named slots: icon, preview, approve, deny.
 * theme="host" uses the host's --paui-* palette.
 * variant="inline" shows a plain request row; decisions always emit always:false.
 * Resolved inline rows retain their title/description; the host owns result UI.
 * Emits paui-approval-decision. A requested decision never changes host status.
 */
export class PauiApprovalCard extends HTMLElement {
	#decision = createApprovalDecision({ active: false });
	#customLabels = {};
	#timer = null;
	#connected = false;
	#focusOnResult = false;
	#renderedStatus = null;
	#renderedId = null;
	#motionTimer = null;
	#leaveTimer = null;
	#actions = {};

	static observedAttributes = ["variant", "lang"];

	attributeChangedCallback(name) {
		if (name === "variant") this.#renderedStatus = null;
		this.#render();
	}

	get labels() {
		return { ...this.#customLabels };
	}

	set labels(value) {
		this.#customLabels = { ...value };
		this.#render();
	}

	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this.shadowRoot.innerHTML = `
			<style>
:host { display:block; min-width:0; }
[hidden] { display:none !important; }
.ui-apc {
	--ui-apc-tray: var(--_apc-raised, var(--_apc-surface, light-dark(#f0f0f0, #111113)));
	--ui-apc-bg: var(--_apc-surface, light-dark(#ffffff, #19191b));
	--ui-apc-ink: var(--_apc-ink, light-dark(#171717, #ededed));
	--ui-apc-text: var(--_apc-text, light-dark(#6b6b6b, #a1a1a1));
	--ui-apc-muted: var(--_apc-faint, light-dark(#8a8a8a, #8b8b92));
	--ui-apc-line: var(--_apc-border, light-dark(#ececec, #2a2a2e));
	--ui-apc-hover: var(--_apc-subtle, var(--_apc-raised, light-dark(#e4e4e5, #222225)));
	--ui-apc-primary: var(--_apc-primary, light-dark(#171717, #ededed));
	--ui-apc-primary-hover: var(--_apc-primary-hover, light-dark(#2e2e2e, #ffffff));
	--ui-apc-primary-ink: var(--_apc-on-primary, light-dark(#ffffff, #19191b));
	--ui-apc-primary-kbd: var(--_apc-primary-kbd, light-dark(rgba(255, 255, 255, 0.14), rgba(0, 0, 0, 0.08)));
	--ui-apc-primary-kbd-ink: var(--_apc-on-primary, light-dark(rgba(255, 255, 255, 0.72), rgba(25, 25, 27, 0.6)));
	--ui-apc-kbd: var(--_apc-subtle, light-dark(rgba(0, 0, 0, 0.055), rgba(255, 255, 255, 0.07)));
	--ui-apc-box: var(--_apc-strong-border, light-dark(#d4d4d4, rgba(255, 255, 255, 0.2)));
	--ui-apc-box-hover: var(--_apc-box-hover, light-dark(#b5b5b5, rgba(255, 255, 255, 0.32)));
	--ui-apc-focus: var(--_apc-focus, light-dark(rgba(0, 96, 226, 0.7), rgba(77, 141, 255, 0.8)));
	--ui-apc-timer-low: var(--_apc-warn, light-dark(#b25e00, #e6c24d));
	--ui-apc-neutral-bg: var(--_apc-subtle, light-dark(#f2f2f2, rgba(255, 255, 255, 0.07)));
	--ui-apc-med-bg: var(--_apc-warn-soft, light-dark(#fbf5e2, color-mix(in srgb, #e6c24d 12%, transparent)));
	--ui-apc-med-ink: var(--_apc-warn, light-dark(#8f6c00, #e6c24d));
	--ui-apc-high-bg: var(--_apc-danger-soft, light-dark(#fdedeb, color-mix(in srgb, #ff6b5f 12%, transparent)));
	--ui-apc-high-ink: var(--_apc-danger, light-dark(#c4320a, #ff8a7a));
	--ui-apc-ok-bg: var(--_apc-success-soft, light-dark(#e9f6ee, color-mix(in srgb, #7dcf9f 13%, transparent)));
	--ui-apc-ok-ink: var(--_apc-success, light-dark(#1e8a4f, #5fc88a));
	--ui-apc-ease: cubic-bezier(0.22, 1, 0.36, 1);
	position: relative;
	box-sizing: border-box;
	width: 100%;
	min-width: 0;
	overflow: hidden;
	container-type: inline-size;
	padding: 4px;
	border-radius: calc(var(--paui-radius-lg, 10px) + 10px);
	background: var(--ui-apc-tray);
	color: var(--ui-apc-text);
	font-family: var(
		--paui-font,
		"Inter",
		ui-sans-serif,
		system-ui,
		-apple-system,
		"Segoe UI",
		Roboto,
		sans-serif
	);
	font-size: 13px;
	line-height: 1.45;
	letter-spacing: -0.006em;
	text-align: left;
	-webkit-font-smoothing: antialiased;
	transition: height 520ms var(--ui-apc-ease);
}
:host([theme="host"]) .ui-apc {
	--_apc-surface: var(--paui-surface);
	--_apc-raised: var(--paui-surface-raised);
	--_apc-ink: var(--paui-ink);
	--_apc-text: var(--paui-muted);
	--_apc-faint: var(--paui-faint, var(--paui-muted));
	--_apc-border: var(--paui-border);
	--_apc-strong-border: var(--paui-border-strong, var(--paui-border));
	--_apc-subtle: var(--paui-subtle);
	--_apc-primary: var(--paui-primary, var(--paui-ink));
	--_apc-on-primary: var(--paui-on-primary, var(--paui-surface));
	--_apc-primary-hover: color-mix(in srgb, var(--_apc-primary) 86%, var(--ui-apc-bg));
	--_apc-primary-kbd: color-mix(in srgb, var(--_apc-on-primary) 14%, transparent);
	--_apc-box-hover: color-mix(in srgb, var(--_apc-strong-border) 80%, var(--ui-apc-ink));
	--_apc-focus: var(--paui-focus, var(--paui-accent));
	--_apc-warn: var(--paui-warn);
	--_apc-warn-soft: var(--paui-warn-soft, color-mix(in srgb, var(--_apc-warn) 14%, transparent));
	--_apc-danger: var(--paui-danger);
	--_apc-danger-soft: var(--paui-danger-soft, color-mix(in srgb, var(--_apc-danger) 14%, transparent));
	--_apc-success: var(--paui-success);
	--_apc-success-soft: var(--paui-success-soft, color-mix(in srgb, var(--_apc-success) 14%, transparent));
	box-shadow: var(--paui-shadow-card, none);
}
.ui-apc *,
.ui-apc *::before,
.ui-apc *::after {
	box-sizing: border-box;
}
.ui-apc__card {
	position: relative;
	border-radius: calc(var(--paui-radius-lg, 10px) + 6px);
	background: var(--ui-apc-bg);
	box-shadow: var(
		--aui-shadow-card,
		0 0 0 1px var(--ui-apc-line),
		0 1px 2px rgba(0, 0, 0, 0.04)
	);
}
.ui-apc__pending > .ui-apc__card {
	padding: 16px;
}
.ui-apc__pending[data-leaving] {
	position: absolute;
	top: 4px;
	left: 4px;
	right: 4px;
	pointer-events: none;
	animation: ui-apc-out 280ms var(--ui-apc-ease) both;
}
.ui-apc__pending[data-entering] {
	animation: ui-apc-in 420ms var(--ui-apc-ease) 80ms both;
}
.ui-apc[data-busy] .ui-apc__pending {
	pointer-events: none;
}
.ui-apc__head {
	display: grid;
	grid-template-columns: auto minmax(0, 1fr) auto;
	align-items: start;
	gap: 12px;
}
.ui-apc__icon {
	display: grid;
	place-items: center;
	width: 32px;
	height: 32px;
	border-radius: 9px;
	background: transparent;
	box-shadow: inset 0 0 0 1px var(--ui-apc-line);
	color: var(--ui-apc-ink);
}
.ui-apc__icon svg {
	width: 16px;
	height: 16px;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.7;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.ui-apc__titles {
	min-width: 0;
	padding-top: 1px;
}
.ui-apc__title {
	margin: 0;
	overflow: hidden;
	color: var(--ui-apc-ink);
	font-size: 14px;
	font-weight: 550;
	line-height: 20px;
	letter-spacing: -0.011em;
	text-align: start;
	white-space: nowrap;
	text-overflow: ellipsis;
}
.ui-apc__desc {
	margin: 1px 0 0;
	overflow: hidden;
	font-size: 13px;
	line-height: 18px;
	text-align: start;
	white-space: nowrap;
	text-overflow: ellipsis;
}
.ui-apc__risk {
	display: inline-flex;
	align-items: center;
	gap: 0;
	height: 22px;
	margin-top: 1px;
	padding: 0 7px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 1px);
	background: var(--ui-apc-neutral-bg);
	color: var(--ui-apc-text);
	font-size: 12px;
	font-weight: 500;
	line-height: 1;
	white-space: nowrap;
}
.ui-apc__risk-dot {
	display: none;
}
.ui-apc__risk-word {
	white-space: pre;
}
.ui-apc__risk[data-risk="medium"] {
	background: var(--ui-apc-med-bg);
	color: var(--ui-apc-med-ink);
}
.ui-apc__risk[data-risk="high"] {
	background: var(--ui-apc-high-bg);
	color: var(--ui-apc-high-ink);
}
.ui-apc__preview {
	display: grid;
	gap: 12px;
	max-height: 360px;
	overflow-y: auto;
	overscroll-behavior: contain;
	margin-top: 14px;
	padding-top: 14px;
	border-top: 1px solid var(--ui-apc-line);
}
.ui-apc__custom {
	min-width: 0;
}
.ui-apc__custom + .ui-apc__details {
	padding-top: 2px;
}
.ui-apc__details {
	display: grid;
	grid-template-columns: fit-content(min(40%, 180px)) minmax(0, 1fr);
	gap: 6px 16px;
	margin: 0;
}
.ui-apc__detail {
	display: contents;
}
.ui-apc__detail dt {
	min-width: 0;
	overflow: hidden;
	color: var(--ui-apc-muted);
	overflow-wrap: normal;
	text-overflow: ellipsis;
}
.ui-apc__detail dd {
	min-width: 0;
	margin: 0;
	overflow-x: auto;
	color: var(--ui-apc-ink);
	text-align: start;
	overflow-wrap: anywhere;
}
.ui-apc__always {
	display: flex;
	width: fit-content;
	max-width: 100%;
	margin-top: 14px;
	align-items: flex-start;
	gap: 8px;
	min-width: 0;
	cursor: pointer;
	user-select: none;
}
.ui-apc__always-label {
	min-width: 0;
	overflow-wrap: anywhere;
}
.ui-apc__box {
	position: relative;
	display: grid;
	flex: none;
	margin-top: 1.5px;
	width: 16px;
	height: 16px;
}
.ui-apc__box input {
	appearance: none;
	-webkit-appearance: none;
	width: 16px;
	height: 16px;
	margin: 0;
	border-radius: 5px;
	background: var(--ui-apc-bg);
	box-shadow: inset 0 0 0 1px var(--ui-apc-box);
	cursor: pointer;
	transition:
		background-color 160ms ease,
		box-shadow 160ms ease;
}
.ui-apc__box input:hover {
	box-shadow: inset 0 0 0 1px var(--ui-apc-box-hover);
}
.ui-apc__box input:checked {
	background: var(--ui-apc-primary);
	box-shadow: inset 0 0 0 1px var(--ui-apc-primary);
}
.ui-apc__box input:focus-visible {
	outline: 2px solid var(--ui-apc-focus);
	outline-offset: 2px;
}
.ui-apc__box svg {
	position: absolute;
	inset: 0;
	width: 16px;
	height: 16px;
	fill: none;
	stroke: var(--ui-apc-primary-ink);
	stroke-width: 1.8;
	stroke-linecap: round;
	stroke-linejoin: round;
	opacity: 0;
	transform: scale(0.6);
	transition:
		opacity 160ms ease,
		transform 260ms var(--ui-apc-ease);
	pointer-events: none;
}
.ui-apc__box input:checked + svg {
	opacity: 1;
	transform: none;
}
.ui-apc__label {
	overflow: hidden;
	padding: 6px 8px 4px;
	color: var(--ui-apc-muted);
	font-size: 12.5px;
	line-height: 16px;
	white-space: nowrap;
	text-overflow: ellipsis;
}
.ui-apc[data-label] .ui-apc__pending[data-leaving] {
	top: 30px;
}
.ui-apc[data-actions="card"] {
	padding: 0;
	border-radius: calc(var(--paui-radius-lg, 10px) + 6px);
	background: transparent;
}
.ui-apc[data-actions="card"] .ui-apc__card,
:host([theme="host"]) .ui-apc__card {
	box-shadow: inset 0 0 0 1px var(--ui-apc-line);
}
.ui-apc[data-actions="card"] .ui-apc__pending[data-leaving] {
	top: 0;
	left: 0;
	right: 0;
}
.ui-apc[data-actions="card"][data-label] .ui-apc__pending[data-leaving] {
	top: 26px;
}
.ui-apc[data-actions="card"] .ui-apc__label {
	padding-left: 2px;
}
.ui-apc__card > .ui-apc__foot {
	min-height: 0;
	margin-top: 16px;
	padding: 14px 0 0;
	border-top: 1px solid var(--ui-apc-line);
}
.ui-apc__card > .ui-apc__foot .ui-apc__always {
	margin-top: 0;
}
.ui-apc__foot {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 6px 12px;
	min-height: 44px;
	padding: 6px 2px 2px 10px;
}
.ui-apc__expires {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	min-width: 0;
	color: var(--ui-apc-muted);
	font-size: 12.5px;
	font-variant-numeric: tabular-nums;
	white-space: nowrap;
	transition: color 300ms ease;
}
.ui-apc__expires svg {
	width: 14px;
	height: 14px;
	flex: none;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.5;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.ui-apc__expires[data-low] {
	color: var(--ui-apc-timer-low);
}
.ui-apc__actions {
	display: flex;
	flex: 0 1 auto;
	flex-wrap: wrap;
	justify-content: flex-end;
	gap: 4px;
	min-width: 0;
	margin-left: auto;
}
.ui-apc__btn {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 8px;
	height: 34px;
	padding: 0 12px;
	border: 0;
	border-radius: calc(var(--paui-radius, 7px) + 3px);
	font: inherit;
	font-size: 13px;
	font-weight: 500;
	line-height: 1;
	white-space: nowrap;
	cursor: pointer;
	-webkit-tap-highlight-color: transparent;
	transition:
		background-color 160ms ease,
		box-shadow 160ms ease,
		transform 160ms var(--ui-apc-ease),
		opacity 160ms ease;
}
.ui-apc__btn:active,
.ui-apc__btn[data-pressed] {
	transform: scale(0.97);
}
.ui-apc__btn:focus-visible {
	outline: 2px solid var(--ui-apc-focus);
	outline-offset: 2px;
}
.ui-apc__btn--primary {
	padding-right: 8px;
	background: var(--ui-apc-primary);
	color: var(--ui-apc-primary-ink);
	box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
}
.ui-apc__btn--primary:hover,
.ui-apc__btn--primary[data-pressed] {
	background: var(--ui-apc-primary-hover);
}
.ui-apc__btn--quiet {
	padding-right: 8px;
	background: transparent;
	color: var(--ui-apc-ink);
}
.ui-apc__btn--quiet:hover,
.ui-apc__btn--quiet[data-pressed] {
	background: var(--ui-apc-hover);
}
.ui-apc__btn--ghost {
	background: transparent;
	color: var(--ui-apc-text);
}
.ui-apc__btn--ghost:hover {
	background: var(--ui-apc-hover);
	color: var(--ui-apc-ink);
}
.ui-apc[data-busy] .ui-apc__btn:not(.ui-apc__approve),
.ui-apc[data-busy] .ui-apc__always {
	opacity: 0.5;
}
.ui-apc[data-busy] .ui-apc__approve {
	cursor: progress;
}
.ui-apc__kbd {
	display: inline-grid;
	place-items: center;
	min-width: 20px;
	height: 20px;
	padding: 0 5px;
	border-radius: calc(var(--paui-radius-sm, 5px) + 1px);
	background: var(--ui-apc-kbd);
	color: var(--ui-apc-muted);
	font: inherit;
	font-size: 11px;
	font-weight: 500;
	line-height: 1;
}
.ui-apc__btn--primary .ui-apc__kbd {
	background: var(--ui-apc-primary-kbd);
	color: var(--ui-apc-primary-kbd-ink);
}
.ui-apc__spinner {
	width: 20px;
	height: 14px;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.8;
	stroke-linecap: round;
	stroke-dasharray: 26 38;
	transform-origin: 50% 50%;
	animation: ui-apc-spin 800ms linear infinite;
}
.ui-apc__resolved {
	display: flex;
	align-items: center;
	gap: 10px;
	min-height: 48px;
	padding: 12px 14px;
	outline: none;
	animation: ui-apc-in 420ms var(--ui-apc-ease) 120ms both;
}
.ui-apc__resolved:focus-visible {
	outline: 2px solid var(--ui-apc-focus);
	outline-offset: -2px;
}
.ui-apc__mark {
	display: grid;
	flex: none;
	place-items: center;
	width: 22px;
	height: 22px;
	border-radius: 50%;
	background: var(--ui-apc-ok-bg);
	color: var(--ui-apc-ok-ink);
	animation: ui-apc-pop 460ms var(--ui-apc-ease) 140ms both;
}
.ui-apc__resolved[data-status="denied"] .ui-apc__mark {
	background: var(--ui-apc-neutral-bg);
	color: var(--ui-apc-text);
}
.ui-apc__mark svg {
	width: 14px;
	height: 14px;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.9;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.ui-apc__mark path {
	stroke-dasharray: 1;
	stroke-dashoffset: 1;
	animation: ui-apc-draw 420ms var(--ui-apc-ease) 300ms forwards;
}
.ui-apc__row-title {
	flex: 1 1 auto;
	min-width: 0;
	overflow: hidden;
	color: var(--ui-apc-ink);
	font-size: 13.5px;
	font-weight: 500;
	white-space: nowrap;
	text-overflow: ellipsis;
}
.ui-apc__row-status {
	flex: none;
	color: var(--ui-apc-muted);
	white-space: nowrap;
}
.ui-apc__sr {
	position: absolute;
	width: 1px;
	height: 1px;
	margin: -1px;
	padding: 0;
	overflow: hidden;
	clip: rect(0 0 0 0);
	white-space: nowrap;
	border: 0;
}
@container (max-width: 400px) {
	.ui-apc__actions {
		flex: 1 1 100%;
		margin-left: 0;
	}
	.ui-apc__foot {
		padding-left: 2px;
	}
	.ui-apc__expires {
		padding-left: 8px;
	}
	.ui-apc__actions .ui-apc__btn {
		flex: 1 1 0;
		padding: 0 10px;
	}
	.ui-apc__kbd {
		display: none;
	}
}
@container (max-width: 340px) {
	.ui-apc__pending > .ui-apc__card {
		padding: 14px;
	}
	.ui-apc__head {
		gap: 10px;
	}
	.ui-apc__risk-word {
		display: none;
	}
	.ui-apc__row-time {
		display: none;
	}
	.ui-apc__details {
		column-gap: 12px;
	}
}
@media (hover: none) {
	.ui-apc__kbd {
		display: none;
	}
}
@keyframes ui-apc-out {
	to {
		opacity: 0;
		transform: translateY(-6px) scale(0.985);
		filter: blur(2px);
	}
}
@keyframes ui-apc-in {
	from {
		opacity: 0;
		transform: translateY(4px);
		filter: blur(2px);
	}
	to {
		opacity: 1;
		transform: none;
		filter: none;
	}
}
@keyframes ui-apc-pop {
	from {
		opacity: 0;
		transform: scale(0.5);
	}
	to {
		opacity: 1;
		transform: none;
	}
}
@keyframes ui-apc-draw {
	to {
		stroke-dashoffset: 0;
	}
}
@keyframes ui-apc-spin {
	to {
		transform: rotate(360deg);
	}
}
@media (prefers-reduced-motion: reduce) {
	.ui-apc,
	.ui-apc *,
	.ui-apc *::before,
	.ui-apc *::after {
		animation-duration: 1ms !important;
		animation-delay: 0ms !important;
		transition-duration: 1ms !important;
	}
	.ui-apc__spinner {
		animation: ui-apc-spin 1.6s linear infinite !important;
	}
	.ui-apc__mark path {
		stroke-dashoffset: 0;
	}
}

.ui-apc__box input { border:0; }
.ui-apc__expires { margin:0; }
.ui-apc__custom slot { display:contents; }
.ui-apc__mark { animation:none; }
.ui-apc__mark path { animation:none; stroke-dashoffset:0; }
.ui-apc__resolved { animation:none; }
.ui-apc__resolved[data-entering] { animation:ui-apc-in 420ms var(--ui-apc-ease) 120ms both; }
.ui-apc__resolved[data-entering] .ui-apc__mark { animation:ui-apc-pop 460ms var(--ui-apc-ease) 140ms both; }
.ui-apc__resolved[data-entering] .ui-apc__mark path { stroke-dashoffset:1; animation:ui-apc-draw 420ms var(--ui-apc-ease) 300ms forwards; }
.result:focus-visible { outline:2px solid var(--ui-apc-focus); outline-offset:2px; }
@media (prefers-reduced-motion:reduce) { .ui-apc__resolved[data-entering] .ui-apc__mark path { stroke-dashoffset:0; } }

:host([variant="inline"]) .ui-apc {
	font-size: .8125rem;
	padding: 0;
	border-radius: 0;
	background: transparent;
	overflow: visible;
	transition: none;
}
:host([variant="inline"]) .pending > .card {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 8px 16px;
	min-height: 36px;
	padding: 6px 0;
	border-radius: 0;
	background: transparent;
	box-shadow: none;
}
:host([variant="inline"]) .ui-apc__head {
	display: block;
	flex: 1 1 12em;
	min-width: 0;
}
:host([variant="inline"]) .ui-apc__title,
:host([variant="inline"]) .ui-apc__desc {
	overflow: visible;
	white-space: normal;
	overflow-wrap: anywhere;
	line-height: 1.45;
}
:host([variant="inline"]) .ui-apc__title {
	font-size: 1em;
}
:host([variant="inline"]) .ui-apc__desc {
	font-size: .9375em;
}
:host([variant="inline"]) .ui-apc__title:focus-visible {
	outline: 2px solid var(--ui-apc-focus);
	outline-offset: 3px;
}
:host([variant="inline"]) .card > .ui-apc__foot {
	flex: 0 1 auto;
	min-width: 0;
	margin: 0;
	padding: 0;
	border: 0;
}
:host([variant="inline"]) .ui-apc__actions {
	flex: 0 1 auto;
	justify-content: flex-start;
	margin: 0;
}
:host([variant="inline"]) .ui-apc__btn {
	flex: 0 1 auto;
	max-width: 100%;
	height: auto;
	min-height: 30px;
	padding: .5em .75em;
	font-size: 1em;
	line-height: 1.3;
	white-space: normal;
	overflow-wrap: anywhere;
}
:host([variant="inline"]) .ui-apc__expires {
	padding: 0;
	font-size: .9375em;
	white-space: normal;
	overflow-wrap: anywhere;
}
:host([variant="inline"]) slot[name="approve"],
:host([variant="inline"]) slot[name="deny"] {
	min-width: 0;
	max-width: 100%;
}
:host([variant="inline"]) ::slotted(button) {
	box-sizing: border-box;
	max-width: 100%;
	white-space: normal;
	overflow-wrap: anywhere;
}
:host([theme="host"][variant="inline"]) .ui-apc {
	font-size: var(--paui-row-font-size, .8125rem);
	box-shadow: none;
}
:host([theme="host"][variant="inline"]) .pending > .card {
	min-height: var(--paui-row-min-height, 36px);
	padding-inline: var(--paui-row-padding-inline, 0px);
}
:host([theme="host"][variant="inline"]) .ui-apc__desc,
:host([theme="host"][variant="inline"]) .ui-apc__expires {
	font-size: var(--paui-row-meta-size, .9375em);
}

</style>
			<section class="approval ui-apc" data-actions="card" role="group" aria-labelledby="title" hidden>
				<div class="pending ui-apc__pending"><div class="card ui-apc__card">
					<div class="ui-apc__head">
						<span class="ui-apc__icon" aria-hidden="true"><slot name="icon"><svg viewBox="0 0 20 20"><path d="M3 6.5 10 3l7 3.5v7L10 17l-7-3.5zM3 6.5l7 4 7-4M10 10.5V17"/></svg></slot></span>
						<div class="ui-apc__titles"><h3 class="ui-apc__title" id="title" dir="auto"></h3><p class="description ui-apc__desc" id="description" dir="auto"></p></div>
						<span class="risk ui-apc__risk"><span class="ui-apc__risk-dot" aria-hidden="true"></span><span class="risk-label"></span><span class="ui-apc__risk-word"></span></span>
					</div>
					<div class="preview ui-apc__preview"><div class="ui-apc__custom" hidden><slot name="preview"></slot></div><dl class="ui-apc__details"></dl></div>
					<div class="ui-apc__foot">
						<label class="always ui-apc__always"><span class="ui-apc__box"><input type="checkbox"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8.3 6.8 11 12 5.2"/></svg></span><span class="ui-apc__always-label"></span></label>
						<p class="timer ui-apc__expires"></p>
						<div class="actions ui-apc__actions">
							<button type="button" class="deny ui-apc__btn ui-apc__btn--quiet ui-apc__deny" aria-keyshortcuts="Escape"><span class="deny-label"></span><kbd class="ui-apc__kbd" aria-hidden="true">Esc</kbd></button>
							<slot name="deny" hidden></slot>
							<button type="button" class="approve ui-apc__btn ui-apc__btn--primary ui-apc__approve" aria-keyshortcuts="Meta+Enter Control+Enter"><span class="approve-label"></span><kbd class="ui-apc__kbd" aria-hidden="true">⌘↵</kbd><svg class="ui-apc__spinner" viewBox="0 0 16 16" aria-hidden="true" hidden><circle cx="8" cy="8" r="6"/></svg></button>
							<slot name="approve" hidden></slot>
						</div>
					</div>
				</div></div>
				<div class="resolved ui-apc__card ui-apc__resolved" tabindex="-1" hidden>
					<span class="ui-apc__mark" aria-hidden="true"><svg viewBox="0 0 16 16"><path pathLength="1" d="M4.2 8.4 6.9 11 11.8 5.6"/></svg></span>
					<span id="resolved-title" class="resolved-title ui-apc__row-title" dir="auto"></span><span class="result ui-apc__row-status"><span class="result-label"></span><span class="ui-apc__row-extra"></span><span class="ui-apc__row-time"></span></span>
				</div>
				<span id="outcome" class="announcement ui-apc__sr" role="status" aria-live="polite"></span>
			</section>`;
		this.shadowRoot
			.querySelector('slot[name="preview"]')
			.addEventListener("slotchange", () => this.#render());
		for (const decision of ["deny", "approve"]) {
			const slot = this.shadowRoot.querySelector(`slot[name="${decision}"]`);
			const fallback = this.shadowRoot.querySelector(`.${decision}`);
			const action = { slot, fallback, custom: undefined };
			this.#actions[decision] = action;
			fallback.addEventListener("click", () => {
				if (!action.custom) this.#decide(decision);
			});
			slot.addEventListener("slotchange", () =>
				this.#syncSlottedAction(action),
			);
			slot.addEventListener("click", (event) => {
				this.#syncSlottedAction(action);
				const button = action.custom?.button;
				if (
					!button ||
					!event.composedPath().includes(button) ||
					event.defaultPrevented
				)
					return;
				event.preventDefault();
				if (!this.#isActionDisabled(button)) this.#decide(decision);
			});
		}
		this.shadowRoot
			.querySelector("input")
			.addEventListener("change", (event) => {
				this.#decision.setAlways(event.target.checked);
			});
		this.addEventListener("pointerenter", () => this.#pause("hover", true));
		this.addEventListener("pointerleave", () => this.#pause("hover", false));
		this.addEventListener("focusin", () => this.#pause("focus", true));
		this.addEventListener("focusout", () => {
			queueMicrotask(() => this.#pause("focus", this.#hasFocus()));
		});
		this.shadowRoot.addEventListener("keydown", (event) => {
			if (event.defaultPrevented || event.isComposing || event.repeat) return;
			if (
				event.key === "Escape" ||
				(event.key === "Enter" && (event.ctrlKey || event.metaKey))
			) {
				const decision = event.key === "Escape" ? "deny" : "approve";
				const button = this.#actions[decision].custom?.button;
				if (!this.#canDecide() || this.#isActionDisabled(button)) return;
				event.preventDefault();
				event.stopPropagation();
				this.#decide(decision);
			}
		});
		if (Object.hasOwn(this, "request")) {
			const request = this.request;
			delete this.request;
			this.request = request;
		}
		if (Object.hasOwn(this, "labels")) {
			const value = this.labels;
			delete this.labels;
			this.labels = value;
		}
	}

	connectedCallback() {
		this.#connected = true;
		this.#decision.setActive(true, Date.now());
		if (this.#renderedStatus && this.#renderedStatus !== "pending") {
			const pending = this.shadowRoot.querySelector(".pending");
			pending.hidden = true;
			pending.removeAttribute("data-leaving");
		}
		this.#render();
		this.#startTimer();
	}

	disconnectedCallback() {
		this.#connected = false;
		this.#decision.setActive(false, Date.now());
		clearInterval(this.#timer);
		clearTimeout(this.#motionTimer);
		clearTimeout(this.#leaveTimer);
		this.#timer = null;
		this.shadowRoot.querySelector(".approval").style.height = "";
		this.shadowRoot.querySelector(".pending").removeAttribute("data-entering");
		this.shadowRoot.querySelector(".resolved").removeAttribute("data-entering");
	}

	set request(value) {
		const previous = this.#request;
		const focusedResult = this.shadowRoot.activeElement;
		const hadResultFocus =
			previous &&
			(previous.status ?? "pending") !== "pending" &&
			(focusedResult === this.shadowRoot.querySelector(".resolved") ||
				(this.getAttribute("variant") === "inline" &&
					focusedResult === this.shadowRoot.querySelector("h3")));
		const hadFocus =
			this.#hasFocus() ||
			(this.#focusOnResult &&
				this.ownerDocument.activeElement === this.ownerDocument.body);
		this.#decision.setRequest(value, Date.now());
		if (
			!previous ||
			!value ||
			previous.id !== value.id ||
			previous.expiresAt !== value.expiresAt ||
			previous.reviewTimeoutMs !== value.reviewTimeoutMs
		)
			this.#focusOnResult = false;
		this.#render();
		this.#startTimer();
		if (hadResultFocus && value && (value.status ?? "pending") === "pending") {
			const id = value.id;
			queueMicrotask(() => {
				if (
					!this.isConnected ||
					this.#request?.id !== id ||
					!this.#canDecide() ||
					(this.shadowRoot.activeElement !== focusedResult &&
						this.ownerDocument.activeElement !== this.ownerDocument.body)
				)
					return;
				for (const decision of ["approve", "deny"]) {
					const action = this.#actions[decision];
					this.#syncSlottedAction(action);
					const button = action.custom?.button ?? action.fallback;
					if (this.#isActionDisabled(button)) continue;
					button.focus();
					if (button.getRootNode().activeElement === button) break;
				}
			});
		}
		if (
			hadFocus &&
			previous &&
			previous.id === value?.id &&
			(previous.status ?? "pending") === "pending" &&
			value?.status &&
			value.status !== "pending" &&
			this.isConnected
		) {
			if (this.getAttribute("variant") === "inline") {
				queueMicrotask(() => {
					if (
						this.isConnected &&
						this.getAttribute("variant") === "inline" &&
						this.#request?.id === value.id &&
						this.#request.status !== "pending" &&
						(this.#hasFocus() ||
							this.ownerDocument.activeElement === this.ownerDocument.body)
					)
						this.shadowRoot.querySelector("h3").focus();
				});
			} else {
				this.shadowRoot.querySelector(".resolved").focus();
			}
			this.#focusOnResult = false;
		}
	}

	get request() {
		return this.#decision.request;
	}

	get #request() {
		return this.#decision.request;
	}

	get #remaining() {
		return this.#decision.state.remainingMs;
	}

	get #expired() {
		return this.#decision.state.expired;
	}

	get #always() {
		return this.#decision.state.always;
	}

	#canDecide() {
		return this.#decision.state.canDecide;
	}

	#hasFocus() {
		const active = this.getRootNode().activeElement;
		return Boolean(
			this.shadowRoot.activeElement ||
				(active && active !== this && this.contains(active)),
		);
	}

	#isActionDisabled(button) {
		return (
			button?.matches(":disabled") ||
			button?.getAttribute("aria-disabled") === "true"
		);
	}

	#syncSlottedAction(action) {
		const { slot, fallback, custom } = action;
		const [candidate, other] = slot.assignedElements();
		const button =
			!other &&
			candidate?.localName === "button" &&
			candidate.namespaceURI === this.namespaceURI
				? candidate
				: undefined;
		if (button !== custom?.button) {
			if (custom) {
				this.#lockSlottedButton(custom, false);
				this.#restoreAttribute(
					custom.button,
					"aria-keyshortcuts",
					custom.shortcuts,
				);
			}
			action.custom = button
				? { button, shortcuts: button.getAttribute("aria-keyshortcuts") }
				: undefined;
			slot.hidden = !button;
			fallback.hidden = Boolean(button);
			if (button)
				button.setAttribute(
					"aria-keyshortcuts",
					fallback.getAttribute("aria-keyshortcuts"),
				);
		}
		if (action.custom)
			this.#lockSlottedButton(
				action.custom,
				!this.#canDecide() || this.#remaining === 0,
			);
	}

	#lockSlottedButton(custom, locked) {
		if (locked) {
			if (custom.ariaDisabled === undefined)
				custom.ariaDisabled = custom.button.getAttribute("aria-disabled");
			custom.button.setAttribute("aria-disabled", "true");
		} else if (custom.ariaDisabled !== undefined) {
			this.#restoreAttribute(
				custom.button,
				"aria-disabled",
				custom.ariaDisabled,
			);
			delete custom.ariaDisabled;
		}
	}

	#restoreAttribute(element, name, value) {
		if (value === null) element.removeAttribute(name);
		else element.setAttribute(name, value);
	}

	#decide(decision) {
		const detail = this.#decision.decide(decision, {
			now: Date.now(),
			allowAlways: this.getAttribute("variant") !== "inline",
		});
		this.#emitDecision(detail);
	}

	#emitDecision(detail) {
		if (!detail) return;
		this.#focusOnResult = this.#hasFocus();
		this.#render();
		this.dispatchEvent(
			new CustomEvent("paui-approval-decision", {
				bubbles: true,
				composed: true,
				detail,
			}),
		);
	}

	#pause(source, paused) {
		this.#decision.setPaused(source, paused, Date.now());
		this.#renderTimer();
	}

	#startTimer() {
		clearInterval(this.#timer);
		this.#timer = null;
		if (
			!this.#connected ||
			!this.isConnected ||
			!this.#decision.state.needsTick
		)
			return;
		this.#timer = setInterval(() => {
			const detail = this.#decision.tick(Date.now());
			this.#renderTimer();
			if (!this.#decision.state.needsTick) {
				clearInterval(this.#timer);
				this.#timer = null;
			}
			this.#emitDecision(detail);
		}, 250);
	}

	#renderTimer() {
		const timer = this.shadowRoot.querySelector(".timer");
		timer.hidden =
			this.#remaining === null ||
			(this.#request?.status ?? "pending") !== "pending";
		if (!timer.hidden) {
			const inline = this.getAttribute("variant") === "inline";
			const labels = inline ? this.#labels() : null;
			const seconds = Math.ceil(this.#remaining / 1000);
			const paused = this.#decision.state.paused;
			timer.textContent =
				this.#remaining <= 0
					? (this.#expired && labels?.expiredPending) ||
						labels?.deadlinePassed ||
						"승인 기한이 지났어요."
					: `${seconds}${labels?.timeRemaining ?? "초 남음"}${paused ? ` · ${labels?.timerPaused ?? "읽는 동안 멈춤"}` : ""}`;
		}
	}

	#labels() {
		const inline = this.getAttribute("variant") === "inline";
		const lang =
			this.#request?.locale ??
			(inline
				? (this.closest("[lang]")?.lang ??
					this.getRootNode().host?.closest("[lang]")?.lang)
				: "");
		const english = lang?.startsWith("en");
		return {
			...(english
				? {
						approve: inline ? "Confirm" : "Approve",
						deny: inline ? "Cancel" : "Deny",
						always: "Always allow this action",
						approved: "Approved",
						denied: "Denied",
						riskLow: "Low",
						riskMedium: "Medium",
						riskHigh: "High",
						riskSuffix: " risk",
						alwaysResult: "Always",
						justNow: "just now",
						busy: "Sending your decision.",
						expiredPending: "Approval deadline passed. Requesting denial.",
						expiredDenied: "Denied because the approval deadline passed.",
						deadlinePassed: "Approval deadline passed.",
						timeRemaining: "s remaining",
						timerPaused: "Paused while reading",
					}
				: {
						approve: inline ? "확인" : "승인",
						deny: inline ? "취소" : "거절",
						always: "이 작업은 앞으로도 허용",
						approved: "승인했어요.",
						denied: "거절했어요.",
						riskLow: "낮은 위험",
						riskMedium: "주의 필요",
						riskHigh: "높은 위험",
						riskSuffix: "",
						alwaysResult: "항상 허용",
						justNow: "방금",
						busy: "결정을 전달하고 있어요.",
						expiredPending: "기한이 지나 거절을 요청했어요.",
						expiredDenied: "기한이 지나 거절됐어요.",
					}),
			...this.#request?.labels,
			...this.#customLabels,
		};
	}

	#formatTime(timestamp) {
		if (
			!Number.isFinite(timestamp) ||
			!Number.isFinite(new Date(timestamp).getTime())
		)
			return "";
		const options = { hour: "numeric", minute: "2-digit" };
		try {
			return new Intl.DateTimeFormat(
				this.#request.locale ?? "ko",
				options,
			).format(timestamp);
		} catch {
			return new Intl.DateTimeFormat("ko", options).format(timestamp);
		}
	}

	#render() {
		const root = this.shadowRoot;
		const card = root.querySelector(".approval");
		card.hidden = !this.#request;
		for (const action of Object.values(this.#actions))
			this.#syncSlottedAction(action);
		if (!this.#request) {
			clearTimeout(this.#leaveTimer);
			clearTimeout(this.#motionTimer);
			card.style.height = "";
			this.#renderedStatus = null;
			this.#renderedId = null;
			return;
		}
		const request = this.#request;
		const inline = this.getAttribute("variant") === "inline";
		const labels = this.#labels();
		const status = request.status ?? "pending";
		const pending = root.querySelector(".pending");
		const resolved = root.querySelector(".resolved");
		const changed = this.#renderedStatus !== status;
		const sameRequest = this.#renderedId === request.id;
		const animate =
			!inline &&
			changed &&
			(this.#renderedStatus === "pending" || status === "pending") &&
			this.#renderedStatus !== null &&
			sameRequest &&
			this.isConnected;
		const oldHeight = card.getBoundingClientRect().height;
		if (changed || !sameRequest) {
			clearTimeout(this.#leaveTimer);
			clearTimeout(this.#motionTimer);
			card.style.height = "";
			pending.removeAttribute("data-entering");
			resolved.removeAttribute("data-entering");
		}
		card.dataset.status = status;
		card.setAttribute(
			"aria-labelledby",
			status === "pending" || inline ? "title" : "resolved-title",
		);
		if (request.description && (status === "pending" || inline))
			card.setAttribute("aria-describedby", "description");
		else card.removeAttribute("aria-describedby");
		const busy = this.#decision.state.busy;
		card.setAttribute("aria-busy", String(busy));
		card.toggleAttribute("data-busy", busy);
		if (status === "pending" || inline) pending.hidden = false;
		else if (animate && this.#renderedStatus === "pending")
			pending.hidden = false;
		else if (changed || !sameRequest) pending.hidden = true;
		pending.toggleAttribute(
			"data-leaving",
			!inline && status !== "pending" && sameRequest && !pending.hidden,
		);
		pending.inert = !inline && status !== "pending";
		if (!inline && status !== "pending")
			pending.setAttribute("aria-hidden", "true");
		else pending.removeAttribute("aria-hidden");
		resolved.hidden = inline || status === "pending";
		const title = root.querySelector("h3");
		if (inline && status !== "pending") {
			title.setAttribute("tabindex", "-1");
			title.setAttribute("aria-describedby", "outcome");
		} else {
			title.removeAttribute("tabindex");
			title.removeAttribute("aria-describedby");
		}
		root.querySelector(".ui-apc__icon").hidden = inline;
		root.querySelector(".ui-apc__foot").hidden = inline && status !== "pending";
		resolved.dataset.status = status;
		root.querySelector(".resolved-title").textContent = request.title ?? "";
		root.querySelector(".resolved-title").title = request.title ?? "";
		root.querySelector("h3").textContent = request.title ?? "";
		root.querySelector("h3").title = request.title ?? "";
		root.querySelector(".description").textContent = request.description ?? "";
		root.querySelector(".description").title = request.description ?? "";
		root.querySelector(".description").hidden = !request.description;
		const icon = root.querySelector('slot[name="icon"] svg');
		icon.setAttribute(
			"viewBox",
			request.icon === "mail" ? "0 0 24 24" : "0 0 20 20",
		);
		// Only fixed, internal glyphs enter the SVG markup. Request text uses textContent.
		icon.innerHTML =
			request.icon === "mail"
				? '<path d="M4 6.5h16v11H4z"></path><path d="m4.5 7 7.5 6 7.5-6"></path>'
				: '<path d="M3 6.5 10 3l7 3.5v7L10 17l-7-3.5zM3 6.5l7 4 7-4M10 10.5V17"></path>';
		const risk = root.querySelector(".risk");
		risk.dataset.risk = request.risk ?? "low";
		risk.hidden = inline || !request.risk;
		root.querySelector(".risk-label").textContent =
			{ low: labels.riskLow, medium: labels.riskMedium, high: labels.riskHigh }[
				request.risk
			] ?? "";
		root.querySelector(".ui-apc__risk-word").textContent = labels.riskSuffix;
		const custom = root.querySelector(".ui-apc__custom");
		custom.hidden =
			root
				.querySelector('slot[name="preview"]')
				.assignedNodes({ flatten: true }).length === 0;
		root.querySelector(".preview").hidden =
			inline || (custom.hidden && !request.details?.length);
		const details = root.querySelector("dl");
		details.replaceChildren();
		details.hidden = !request.details?.length;
		for (const item of request.details ?? []) {
			const row = document.createElement("div");
			row.className = "detail ui-apc__detail";
			const label = document.createElement("dt");
			label.dir = "auto";
			label.textContent = item.label;
			label.title = item.label;
			const value = document.createElement("dd");
			value.dir = "auto";
			value.textContent = item.value;
			row.append(label, value);
			details.append(row);
		}
		root.querySelector(".always").hidden = inline || !request.allowAlways;
		root.querySelector(".ui-apc__always-label").textContent = labels.always;
		root.querySelector(".approve-label").textContent = labels.approve;
		root.querySelector(".deny-label").textContent = labels.deny;
		const checkbox = root.querySelector("input");
		checkbox.checked = this.#always;
		const disabled = !this.#canDecide() || this.#remaining === 0;
		checkbox.disabled = disabled;
		for (const button of root.querySelectorAll("button")) {
			button.disabled = disabled;
			button.setAttribute("aria-disabled", String(disabled));
		}
		root.querySelector(".approve kbd").hidden = inline || busy;
		root.querySelector(".deny kbd").hidden = inline;
		root.querySelector(".ui-apc__spinner").toggleAttribute("hidden", !busy);
		root
			.querySelector(".ui-apc__mark path")
			.setAttribute(
				"d",
				status === "denied"
					? "M5.2 5.2 10.8 10.8M10.8 5.2 5.2 10.8"
					: "M4.2 8.4 6.9 11 11.8 5.6",
			);
		let resultText =
			status === "approved"
				? labels.approved
				: status === "denied"
					? labels.denied
					: "";
		if (this.#expired && (inline || !request.locale?.startsWith("en")))
			resultText =
				status === "denied" ? labels.expiredDenied : labels.expiredPending;
		root.querySelector(".result-label").textContent = resultText;
		root.querySelector(".ui-apc__row-extra").textContent =
			status === "approved" && this.#always ? ` · ${labels.alwaysResult}` : "";
		const resultTime =
			request.resultTime ?? this.#formatTime(request.resolvedAt);
		root.querySelector(".ui-apc__row-time").textContent =
			resultTime && status !== "pending" ? ` · ${resultTime}` : "";
		root.querySelector(".result").hidden = !resultText;
		root.querySelector(".announcement").textContent =
			status === "pending"
				? this.#expired && inline
					? labels.expiredPending
					: busy
						? labels.busy
						: ""
				: `${resultText}: ${request.title}`;
		this.#renderTimer();
		if (animate) {
			if (status === "pending") pending.setAttribute("data-entering", "true");
			else {
				resolved.setAttribute("data-entering", "true");
				clearTimeout(this.#leaveTimer);
				this.#leaveTimer = setTimeout(
					() => {
						pending.hidden = true;
						pending.removeAttribute("data-leaving");
					},
					this.ownerDocument.defaultView.matchMedia(
						"(prefers-reduced-motion: reduce)",
					).matches
						? 1
						: 300,
				);
			}
			const targetHeight = card.getBoundingClientRect().height;
			card.style.height = `${oldHeight}px`;
			void card.offsetHeight;
			card.style.height = `${targetHeight}px`;
			this.#motionTimer = setTimeout(() => {
				card.style.height = "";
				pending.removeAttribute("data-entering");
				resolved.removeAttribute("data-entering");
			}, 740);
		}
		this.#renderedStatus = status;
		this.#renderedId = request.id;
	}
}

if (!customElements.get("paui-approval-card"))
	customElements.define("paui-approval-card", PauiApprovalCard);
