// Generated from src/affika-status-badge.js. Run bun run build:distribution.
// BEGIN STATUS BADGE
class PauiStatusBadgeElement extends HTMLElement {
	constructor() {
		super();
		this.attachShadow({ mode: "open" }).innerHTML = `
			<style>
				:host {
					--badge-ink: var(--paui-neutral, var(--paui-muted, #a7acb9));
					--badge-surface: var(--paui-neutral-soft, var(--paui-subtle, rgb(255 255 255 / 7%)));
					display: inline-flex;
					min-inline-size: 0;
					max-inline-size: 100%;
					vertical-align: middle;
				}
				:host([tone="info"]) {
					--badge-ink: var(--paui-info, #4fb0fe);
					--badge-surface: var(--paui-info-soft, rgb(79 176 254 / 14%));
				}
				:host([tone="success"]) {
					--badge-ink: var(--paui-success, #7dcf9f);
					--badge-surface: var(--paui-success-soft, rgb(125 207 159 / 14%));
				}
				:host([tone="warning"]) {
					--badge-ink: var(--paui-warn, #ffb35c);
					--badge-surface: var(--paui-warn-soft, rgb(242 161 92 / 14%));
				}
				:host([tone="danger"]) {
					--badge-ink: var(--paui-danger, #ff8a7a);
					--badge-surface: var(--paui-danger-soft, rgb(255 107 95 / 14%));
				}
				[part="badge"] {
					box-sizing: border-box;
					display: inline-flex;
					align-items: center;
					gap: 4px;
					min-inline-size: 0;
					padding: 2px 6px;
					border-radius: var(--paui-radius-sm, 5px);
					background: var(--badge-surface);
					color: var(--badge-ink);
					font-size: var(--paui-row-meta-size, .8125rem);
					line-height: 1.35;
					overflow-wrap: anywhere;
				}
				slot[name="icon"] { display: contents; }
			</style>
			<span part="badge"><slot name="icon" part="icon" aria-hidden="true"></slot><span part="label"><slot></slot></span></span>
		`;
	}
}

function defineStatusBadge() {
	if (!customElements.get("paui-status-badge"))
		customElements.define("paui-status-badge", PauiStatusBadgeElement);
}
// END STATUS BADGE

defineStatusBadge();

export const PauiStatusBadge = customElements.get("paui-status-badge");
export { defineStatusBadge };
