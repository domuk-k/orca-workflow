// Generated from src/affika-compact-tabs.js. Run bun run build:distribution.
/**
 * Host-owned tab panels with stable native tab buttons.
 * tabs = [{ id, label, count?, panelId?, disabled? }]
 * Assign selectedId to control selection. Listen for paui-select { id } to change it.
 * Arrow keys, Home, and End move focus. Enter or Space activates the focused tab.
 */
let nextTabSet = 0;

export class PauiCompactTabs extends HTMLElement {
	static observedAttributes = ["label"];

	#prefix = `paui-tabs-${++nextTabSet}`;
	#serial = 0;
	#buttons = new Map();
	#tabs = [];
	#selected = null;
	#controlled = false;
	#list;

	constructor() {
		super();
		this.attachShadow({ mode: "open" }).innerHTML = `
			<style>
				:host { display: block; min-inline-size: 0; max-inline-size: 100%; }
				[part="tablist"] {
					display: flex;
					gap: var(--paui-space-4, 4px);
					padding: 2px;
					overflow-x: auto;
					border-block-end: 1px solid var(--paui-border, rgb(255 255 255 / 14%));
				}
				::slotted(button) {
					flex: none;
					min-block-size: var(--paui-control-lg, 32px);
					padding: 4px 8px;
					border: 0;
					border-radius: var(--paui-radius, 7px);
					background: transparent;
					color: var(--paui-muted, #a7acb9);
					font: inherit;
					white-space: nowrap;
					cursor: pointer;
				}
				::slotted(button[aria-selected="true"]) {
					background: var(--paui-subtle, rgb(255 255 255 / 7%));
					color: var(--paui-ink, #ebebee);
				}
				::slotted(button:focus-visible) {
					outline: 2px solid var(--paui-focus, #4d8dff);
					outline-offset: -2px;
				}
				::slotted(button:disabled) { opacity: 0.5; cursor: default; }
			</style>
			<div role="tablist" part="tablist"><slot name="tab"></slot></div>
		`;
		this.#list = this.shadowRoot.querySelector('[role="tablist"]');
		this.addEventListener("keydown", (event) => this.#moveFocus(event));
		this.addEventListener("focusout", (event) => {
			if (!this.contains(event.relatedTarget)) this.#syncSelection();
		});
	}

	connectedCallback() {
		for (const property of ["selectedId", "tabs"]) {
			if (!Object.hasOwn(this, property)) continue;
			const value = this[property];
			delete this[property];
			this[property] = value;
		}
		const selected = this.tabControl(this.selectedId);
		if (selected) this.#scrollTo(selected);
	}

	get tabs() {
		return this.#tabs.map((tab) => ({ ...tab }));
	}

	set tabs(tabs) {
		const focused = this.getRootNode().activeElement;
		const focusedId = [...this.#buttons].find(
			([, button]) => button === focused,
		)?.[0];
		const ids = new Set();
		this.#tabs = [];
		let cursor = this.firstElementChild;
		for (const tab of tabs ?? []) {
			if (!tab?.id || ids.has(tab.id)) continue;
			ids.add(tab.id);
			this.#tabs.push({ ...tab });
			const button = this.#buttons.get(tab.id) ?? this.#createButton(tab.id);
			button.disabled = Boolean(tab.disabled);
			button.textContent =
				tab.count == null ? tab.label : `${tab.label} (${tab.count})`;
			if (tab.panelId) button.setAttribute("aria-controls", tab.panelId);
			else button.removeAttribute("aria-controls");
			if (button !== cursor) this.insertBefore(button, cursor);
			cursor = button.nextElementSibling;
		}
		for (const [id, button] of this.#buttons) {
			if (ids.has(id)) continue;
			button.remove();
			this.#buttons.delete(id);
		}
		if (!this.#controlled) this.#selected = this.selectedId;
		const next = focusedId && this.#buttons.get(focusedId);
		const target = this.#syncSelection(next);
		if (target) {
			if (focusedId && this.getRootNode().activeElement !== target) {
				target.focus({ preventScroll: true });
			}
			this.#scrollTo(target);
		}
	}

	get selectedId() {
		if (this.#tabs.some((tab) => tab.id === this.#selected && !tab.disabled))
			return this.#selected;
		return this.#controlled
			? null
			: (this.#tabs.find((tab) => !tab.disabled)?.id ?? null);
	}

	set selectedId(id) {
		this.#controlled = true;
		this.#select(id);
	}

	tabControl(id) {
		return this.#buttons.get(id) ?? null;
	}

	attributeChangedCallback() {
		const label = this.getAttribute("label");
		if (label) this.#list.setAttribute("aria-label", label);
		else this.#list.removeAttribute("aria-label");
	}

	#createButton(id) {
		const button = this.ownerDocument.createElement("button");
		button.type = "button";
		button.id = `${this.#prefix}-${++this.#serial}`;
		button.slot = "tab";
		button.setAttribute("role", "tab");
		button.addEventListener("click", () => {
			const change = new CustomEvent("paui-select", {
				detail: { id },
				bubbles: true,
				composed: true,
				cancelable: true,
			});
			if (this.dispatchEvent(change) && !this.#controlled) this.#select(id);
			this.#scrollTo(button);
		});
		this.#buttons.set(id, button);
		return button;
	}

	#select(id) {
		this.#selected = id;
		const focused = this.getRootNode().activeElement;
		this.#syncSelection(focused);
		const visible = this.contains(focused)
			? focused
			: this.tabControl(this.selectedId);
		if (visible) this.#scrollTo(visible);
	}

	#syncSelection(focused = this.getRootNode().activeElement) {
		const selected = this.selectedId;
		const entry =
			[...this.#buttons.values()].find(
				(button) => button === focused && !button.disabled,
			) ??
			this.tabControl(selected) ??
			this.tabControl(this.#tabs.find((tab) => !tab.disabled)?.id);
		for (const [id, button] of this.#buttons) {
			button.setAttribute("aria-selected", String(id === selected));
			button.tabIndex = button === entry ? 0 : -1;
		}
		return entry;
	}

	#moveFocus(event) {
		const buttons = this.#tabs
			.map(({ id }) => this.tabControl(id))
			.filter((button) => !button.disabled);
		const index = buttons.indexOf(event.target);
		if (index === -1 || event.altKey || event.ctrlKey || event.metaKey) return;
		let next;
		const rtl = getComputedStyle(this).direction === "rtl";
		switch (event.key) {
			case "ArrowLeft":
				next = index + (rtl ? 1 : -1);
				break;
			case "ArrowRight":
				next = index + (rtl ? -1 : 1);
				break;
			case "Home":
				next = 0;
				break;
			case "End":
				next = buttons.length - 1;
				break;
			default:
				return;
		}
		event.preventDefault();
		const button = buttons[(next + buttons.length) % buttons.length];
		button.focus({ preventScroll: true });
		this.#syncSelection(button);
		this.#scrollTo(button);
	}

	#scrollTo(button) {
		const bounds = this.#list.getBoundingClientRect();
		const tab = button.getBoundingClientRect();
		if (tab.left < bounds.left)
			this.#list.scrollLeft += tab.left - bounds.left - 2;
		if (tab.right > bounds.right)
			this.#list.scrollLeft += tab.right - bounds.right + 2;
	}
}

if (!customElements.get("paui-compact-tabs"))
	customElements.define("paui-compact-tabs", PauiCompactTabs);
