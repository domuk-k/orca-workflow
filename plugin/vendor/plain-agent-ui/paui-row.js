// Generated from src/affika-row.js. Run bun run build:distribution.
// BEGIN ROW
class PauiRowElement extends HTMLElement {
	static observedAttributes = ["interactive", "href", "label", "icon-label"];

	#primary;
	#titleObserver;

	constructor() {
		super();
		this.attachShadow({ mode: "open" }).innerHTML = `
			<style>
				:host {
					display: block;
					min-inline-size: 0;
					color: var(--paui-ink, #ebebee);
				}
				[part="row"] {
					display: flex;
					align-items: flex-start;
					gap: var(--paui-space-6, 6px);
				}
				[part="primary"] {
					box-sizing: border-box;
					display: flex;
					flex: 1;
					align-items: center;
					gap: var(--paui-space-8, 8px);
					min-inline-size: 0;
					min-block-size: var(--paui-row-min-height, var(--paui-control-lg, 32px));
					padding: var(--paui-space-6, 6px) var(--paui-row-padding-inline, var(--paui-space-8, 8px));
					border: 0;
					border-radius: var(--paui-radius, 7px);
					background: transparent;
					color: inherit;
					font: inherit;
					font-size: var(--paui-row-font-size, inherit);
					text-align: start;
					text-decoration: none;
				}
				:is(a, button) { cursor: pointer; }
				:is(a, button):hover { background: var(--paui-subtle, rgb(255 255 255 / 7%)); }
				:is(a, button):focus-visible {
					outline: 2px solid var(--paui-focus, #4d8dff);
					outline-offset: -2px;
				}
				.content {
					display: flex;
					flex: 1;
					flex-direction: column;
					min-inline-size: 0;
					overflow-wrap: anywhere;
				}
				[part="description"], [part="meta"] {
					color: var(--paui-muted, #a7acb9);
					font-size: var(--paui-row-meta-size, .8125rem);
				}
				::slotted([slot="meta"]) { max-inline-size: 45%; overflow-wrap: anywhere; }
				[part="action"], [part="icon"], [part="end"] { display: contents; }
				#row-icon-label {
					position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden;
					clip-path: inset(50%); white-space: nowrap;
				}
				#row-icon-label[hidden] { display: none; }
			</style>
			<div part="row">
				<span part="primary">
					<slot name="icon" part="icon" aria-hidden="true"></slot>
					<span class="content">
						<span id="row-title" part="title"><span id="row-icon-label" hidden></span><slot></slot></span>
						<slot name="description" part="description"></slot>
					</span>
					<slot name="meta" part="meta"></slot>
					<slot name="end" part="end"></slot>
				</span>
				<slot name="action" part="action"></slot>
			</div>
		`;
		this.#primary = this.shadowRoot.querySelector('[part="primary"]');
	}

	get primaryControl() {
		return this.#primary.matches("button, a") ? this.#primary : null;
	}

	connectedCallback() {
		this.#syncName();
	}

	disconnectedCallback() {
		this.#titleObserver?.disconnect();
	}

	attributeChangedCallback() {
		const href = this.getAttribute("href");
		const tag =
			href !== null
				? "a"
				: this.hasAttribute("interactive")
					? "button"
					: "span";
		if (this.#primary.localName !== tag) {
			const primary = this.ownerDocument.createElement(tag);
			primary.setAttribute("part", "primary");
			if (tag === "button") primary.type = "button";
			const focused = this.shadowRoot.activeElement === this.#primary;
			primary.append(...this.#primary.childNodes);
			this.#primary.replaceWith(primary);
			this.#primary = primary;
			if (focused && tag !== "span") primary.focus({ preventScroll: true });
		}
		if (tag === "a") this.#primary.setAttribute("href", href);
		this.#syncName();
	}

	#syncName() {
		const iconLabel = this.getAttribute("icon-label")?.trim();
		const iconText = this.shadowRoot.querySelector("#row-icon-label");
		const spoken = iconLabel ? `${iconLabel} ` : "";
		if (iconText.textContent !== spoken) iconText.textContent = spoken;
		iconText.hidden = !iconLabel || Boolean(this.primaryControl);
		this.#titleObserver?.disconnect();
		if (!this.primaryControl) return;
		let label = this.getAttribute("label");
		if (iconLabel && !label) {
			label = this.shadowRoot
				.querySelector("#row-title slot")
				.assignedNodes()
				.map((node) => node.textContent)
				.join("")
				.trim()
				.replace(/\s+/g, " ");
			if (this.isConnected) {
				this.#titleObserver ??= new MutationObserver(() => this.#syncName());
				this.#titleObserver.observe(this, {
					childList: true,
					characterData: true,
					subtree: true,
				});
			}
		}
		if (iconLabel || label) {
			this.#primary.setAttribute(
				"aria-label",
				[iconLabel, label].filter(Boolean).join(", "),
			);
			this.#primary.removeAttribute("aria-labelledby");
		} else {
			this.#primary.removeAttribute("aria-label");
			this.#primary.setAttribute("aria-labelledby", "row-title");
		}
	}
}

function defineRow() {
	if (!customElements.get("paui-row"))
		customElements.define("paui-row", PauiRowElement);
}
// END ROW

defineRow();

export const PauiRow = customElements.get("paui-row");
export { defineRow };
