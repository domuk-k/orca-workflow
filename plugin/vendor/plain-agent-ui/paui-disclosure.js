// Generated from src/affika-disclosure.js. Run bun run build:distribution.
// BEGIN DISCLOSURE
class PauiDisclosureElement extends HTMLElement {
	static observedAttributes = ["expanded", "label"];

	#trigger;
	#triggerSlot;
	#slottedTrigger = null;
	#panel;

	constructor() {
		super();
		this.attachShadow({ mode: "open" }).innerHTML = `
			<style>
				:host { display: block; min-inline-size: 0; color: var(--paui-ink, #ebebee); }
				[part="trigger"] {
					box-sizing: border-box;
					display: flex;
					align-items: center;
					gap: var(--paui-space-6, 6px);
					inline-size: 100%;
					min-block-size: var(--paui-row-min-height, var(--paui-control-lg, 32px));
					padding: var(--paui-space-6, 6px) var(--paui-row-padding-inline, var(--paui-space-8, 8px));
					border: 0;
					border-radius: var(--paui-radius, 7px);
					background: transparent;
					color: inherit;
					font: inherit;
					font-size: var(--paui-row-font-size, inherit);
					text-align: start;
					cursor: pointer;
				}
				[part="trigger"]:hover { background: var(--paui-subtle, rgb(255 255 255 / 7%)); }
				[part="trigger"]:focus-visible {
					outline: 2px solid var(--paui-focus, #4d8dff);
					outline-offset: -2px;
				}
				[part="summary"] { flex: 1; min-inline-size: 0; overflow-wrap: anywhere; }
				slot[name="icon"] { display: contents; }
				[part="indicator"] {
					flex: none;
					inline-size: 6px;
					block-size: 6px;
					margin-inline: 4px;
					border: solid currentColor;
					border-width: 0 1px 1px 0;
					transform: translateY(-2px) rotate(45deg);
				}
				:host([expanded]) [part="indicator"] { transform: translateY(2px) rotate(225deg); }
				:host([hide-indicator]) [part="indicator"] { display: none; }
				[hidden] { display: none !important; }
			</style>
			<button type="button" part="trigger" aria-expanded="false" aria-controls="disclosure-panel">
				<slot name="icon" part="icon" aria-hidden="true"></slot>
				<span part="summary"><slot name="summary"></slot></span>
				<span part="indicator" aria-hidden="true"></span>
			</button>
			<slot name="trigger" hidden></slot>
			<div id="disclosure-panel" part="panel" hidden><slot></slot></div>
		`;
		this.#trigger = this.shadowRoot.querySelector("button");
		this.#triggerSlot = this.shadowRoot.querySelector('slot[name="trigger"]');
		this.#panel = this.shadowRoot.getElementById("disclosure-panel");
		this.#trigger.addEventListener("click", () => this.#toggle());
		this.#triggerSlot.addEventListener("slotchange", () => this.#syncTrigger());
		this.#triggerSlot.addEventListener("click", (event) => {
			this.#syncTrigger();
			const button = this.#slottedTrigger?.button;
			if (
				!button ||
				!event.composedPath().includes(button) ||
				event.defaultPrevented ||
				button.matches(":disabled")
			)
				return;
			if (button.type !== "button") event.preventDefault();
			this.#toggle();
		});
	}

	connectedCallback() {
		this.#syncTrigger();
		if (!Object.hasOwn(this, "expanded")) return;
		const expanded = this.expanded;
		delete this.expanded;
		this.expanded = expanded;
	}

	get primaryControl() {
		return this.#slottedTrigger?.button ?? this.#trigger;
	}

	get panel() {
		return this.#panel;
	}

	get expanded() {
		return this.hasAttribute("expanded");
	}

	set expanded(value) {
		this.toggleAttribute("expanded", Boolean(value));
	}

	attributeChangedCallback(name) {
		if (name === "label") {
			this.#syncLabel();
			return;
		}
		if (!this.expanded) {
			const active = this.getRootNode().activeElement;
			const content = this.#panel.querySelector("slot").assignedElements();
			if (content.some((element) => element.contains(active))) {
				this.primaryControl.focus({ preventScroll: true });
			}
		}
		this.primaryControl.setAttribute("aria-expanded", String(this.expanded));
		this.#panel.hidden = !this.expanded;
	}

	#toggle() {
		const expanded = !this.expanded;
		const allowed = this.dispatchEvent(
			new CustomEvent("paui-toggle", {
				detail: { expanded },
				bubbles: true,
				composed: true,
				cancelable: true,
			}),
		);
		if (allowed && !this.hasAttribute("controlled")) this.expanded = expanded;
	}

	#syncTrigger() {
		const [candidate, other] = this.#triggerSlot.assignedElements();
		const button =
			!other &&
			candidate?.localName === "button" &&
			candidate.namespaceURI === this.namespaceURI
				? candidate
				: null;
		const previous = this.#slottedTrigger;
		if (button === (previous?.button ?? null)) return;
		if (previous) {
			this.#restoreLabel(previous);
			this.#restoreAttribute(
				previous.button,
				"aria-expanded",
				previous.expanded,
			);
		}
		this.#slottedTrigger = button
			? { button, expanded: button.getAttribute("aria-expanded") }
			: null;
		this.#triggerSlot.hidden = !button;
		this.#trigger.hidden = Boolean(button);
		this.primaryControl.setAttribute("aria-expanded", String(this.expanded));
		this.#syncLabel();
	}

	#syncLabel() {
		const label = this.getAttribute("label");
		const trigger = this.#slottedTrigger;
		if (!trigger) {
			this.#restoreAttribute(this.#trigger, "aria-label", label || null);
		} else if (label) {
			if (trigger.label === undefined)
				trigger.label = trigger.button.getAttribute("aria-label");
			trigger.button.setAttribute("aria-label", label);
		} else {
			this.#restoreLabel(trigger);
		}
	}

	#restoreLabel(trigger) {
		if (trigger.label === undefined) return;
		this.#restoreAttribute(trigger.button, "aria-label", trigger.label);
		delete trigger.label;
	}

	#restoreAttribute(element, name, value) {
		if (value === null) element.removeAttribute(name);
		else element.setAttribute(name, value);
	}
}

function defineDisclosure() {
	if (!customElements.get("paui-disclosure"))
		customElements.define("paui-disclosure", PauiDisclosureElement);
}
// END DISCLOSURE

defineDisclosure();

export const PauiDisclosure = customElements.get("paui-disclosure");
export { defineDisclosure };
