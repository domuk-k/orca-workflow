// Generated from src/affika-empty-state.js. Run bun run build:distribution.
/**
 * Inline feedback for empty, collecting, and error states. The host provides
 * the title, description, optional icon, and optional actions.
 */
export class PauiEmptyState extends HTMLElement {
	static observedAttributes = ["state"];

	#message;

	constructor() {
		super();
		this.attachShadow({ mode: "open" }).innerHTML = `
			<style>
				:host {
					display: block;
					padding: var(--paui-space-12, 12px);
					min-inline-size: 0;
					border: 1px solid var(--paui-border, rgb(255 255 255 / 14%));
					border-radius: var(--paui-radius, 7px);
					color: var(--paui-muted, #a7acb9);
					overflow-wrap: anywhere;
				}
				[part="title"] { display: block; font-weight: 600; color: var(--paui-ink, #ebebee); }
				:host([state="collecting"]) [part="title"] { color: var(--paui-info, #4fb0fe); }
				:host([state="error"]) [part="title"] { color: var(--paui-danger, #ff8a7a); }
				::slotted([slot="action"]) { margin-block-start: var(--paui-space-8, 8px); }
			</style>
			<div part="message">
				<slot name="icon" part="icon" aria-hidden="true"></slot>
				<span part="title"><slot name="title"></slot></span>
				<div part="description"><slot></slot></div>
			</div>
			<slot name="action" part="action"></slot>
		`;
		this.#message = this.shadowRoot.querySelector('[part="message"]');
	}

	attributeChangedCallback(_name, _old, value) {
		if (value === "collecting") this.#message.setAttribute("role", "status");
		else if (value === "error") this.#message.setAttribute("role", "alert");
		else this.#message.removeAttribute("role");
	}
}

if (!customElements.get("paui-empty-state"))
	customElements.define("paui-empty-state", PauiEmptyState);
