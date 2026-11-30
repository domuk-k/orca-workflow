// Generated from src/affika-tool-call-group.js. Run bun run build:distribution.
/** Optional group. Cards remain host-owned light DOM nodes. */
import { toolCallIcon, toolCallStyles } from "./paui-tool-call-card.js";

export class PauiToolCallGroup extends HTMLElement {
	static observedAttributes = [
		"open",
		"duration",
		"started-at",
		"locale",
		"label",
		"count",
		"empty-label",
		"recorded",
	];
	#observer;
	#timer;
	#startedAt;
	#finishedAt;
	#manual = false;
	#open = false;
	#running = false;
	#icons = "";

	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this.shadowRoot.innerHTML = `<style>${toolCallStyles}</style>
		 <div class="ui-tclc-group">
		  <span class="state ui-tclc-sr" role="status" aria-live="polite"></span>
		  <button type="button" class="head ui-tclc-group__head" aria-expanded="false" aria-controls="tool-list"><span class="ui-tclc-group__stack" aria-hidden="true"></span><span class="ui-tclc-group__title"><span class="ui-tclc-group__label"></span><span class="ui-tclc-group__failed" hidden></span><span class="ui-tclc-group__time"></span></span><svg class="chevron ui-tclc__chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 5.25 6 7.75l2.5-2.5"></path></svg></button>
		  <div class="body ui-tclc__body" id="tool-list" inert><div class="ui-tclc__clip"><div class="ui-tclc-group__list"><slot></slot><p class="ui-tclc-group__empty" hidden></p></div></div></div>
		 </div>`;
		this.shadowRoot.querySelector(".head").addEventListener("click", () => {
			this.open = !this.#open;
		});
		this.shadowRoot
			.querySelector("slot")
			.addEventListener("slotchange", () => this.#sync());
		this.#observer = new MutationObserver(() => this.#sync(true));
		if (Object.hasOwn(this, "open")) {
			const value = this.open;
			delete this.open;
			this.open = value;
			this.#sync();
		}
	}

	connectedCallback() {
		this.#observer.observe(this, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: [
				"status",
				"tool",
				"icon",
				"duration",
				"started-at",
				"slot",
			],
		});
		this.#sync(!this.hasAttribute("open"));
	}

	disconnectedCallback() {
		this.#observer.disconnect();
		this.#clearTimer();
	}

	attributeChangedCallback(name, oldValue, newValue) {
		if (oldValue === newValue) return;
		if (name === "open") {
			const open = this.getAttribute("open");
			this.#setOpen(open !== null && open !== "false");
		}
		this.#sync();
	}

	get open() {
		return this.#open;
	}
	set open(value) {
		this.#manual = true;
		this.#setOpen(Boolean(value));
		this.setAttribute("open", String(Boolean(value)));
	}
	get cards() {
		return this.shadowRoot
			.querySelector("slot")
			.assignedElements()
			.filter((element) => element.localName === "paui-tool-call-card");
	}
	focus(options) {
		this.shadowRoot.querySelector(".head").focus(options);
	}

	#setOpen(value) {
		if (!value && this.contains(this.getRootNode().activeElement)) this.focus();
		this.#open = value;
		this.shadowRoot
			.querySelector(".ui-tclc-group")
			.toggleAttribute("data-open", value);
		this.shadowRoot
			.querySelector(".head")
			.setAttribute("aria-expanded", String(value));
		this.shadowRoot.querySelector(".body").inert = !value;
		if (this.getAttribute("open") !== String(value))
			this.setAttribute("open", String(value));
	}

	#sync(automatic = false) {
		const cards = this.cards;
		const running = cards.some(
			(card) => card.getAttribute("status") === "running",
		);
		const failed = cards.filter(
			(card) => card.getAttribute("status") === "error",
		).length;
		const english = this.getAttribute("locale")?.startsWith("en");
		const rawCount = this.getAttribute("count");
		const providedCount = rawCount?.trim() ? Number(rawCount) : NaN;
		const count =
			Number.isSafeInteger(providedCount) && providedCount >= 0
				? providedCount
				: cards.length;
		const title = this.getAttribute("label")?.trim();
		const label = title
			? `${title} · ${count}`
			: running
				? english
					? "Using tools…"
					: "도구 실행 중…"
				: english
					? `Used ${count} ${count === 1 ? "tool" : "tools"}`
					: `도구 ${count}개 실행`;
		const labelElement = this.shadowRoot.querySelector(".ui-tclc-group__label");
		labelElement.textContent = label;
		labelElement.dataset.text = label;
		labelElement.classList.toggle("ui-tclc__shine", running);
		const failure = this.shadowRoot.querySelector(".ui-tclc-group__failed");
		failure.hidden = !failed;
		failure.textContent = english ? `· ${failed} failed` : `· ${failed}개 실패`;
		this.shadowRoot.querySelector(".state").textContent =
			label +
			(failed ? (english ? `, ${failed} failed` : `, ${failed}개 실패`) : "");
		const root = this.shadowRoot.querySelector(".ui-tclc-group");
		root.toggleAttribute("data-running", running);
		root.dataset.count = String(count);
		const empty = this.shadowRoot.querySelector(".ui-tclc-group__empty");
		empty.hidden = cards.length > 0;
		empty.textContent =
			this.getAttribute("empty-label") ??
			(english ? "No tool calls recorded." : "기록된 도구 호출이 없어요.");
		root.dataset.failed = String(failed);
		const icons = [
			...new Set(
				cards.map((card) =>
					toolCallIcon(card.getAttribute("tool"), card.getAttribute("icon")),
				),
			),
		]
			.slice(0, 3)
			.map((icon) => `<span class="ui-tclc__icon">${icon}</span>`)
			.join("");
		if (icons !== this.#icons) {
			this.shadowRoot.querySelector(".ui-tclc-group__stack").innerHTML = icons;
			this.#icons = icons;
		}
		if (!this.#manual && automatic) this.#setOpen(running || failed > 0);
		if (running && !this.hasAttribute("recorded")) {
			if (this.#startedAt === undefined) this.#startedAt = Date.now();
			this.#finishedAt = undefined;
			if (this.isConnected && this.#timer === undefined)
				this.#timer = setInterval(() => this.#updateTime(), 100);
		} else {
			if (this.#running) this.#finishedAt = Date.now();
			this.#clearTimer();
		}
		this.#running = running;
		this.#updateTime();
	}

	#updateTime() {
		const english = this.getAttribute("locale")?.startsWith("en");
		const start = this.hasAttribute("started-at")
			? Number(this.getAttribute("started-at"))
			: this.#startedAt;
		const raw = this.getAttribute("duration");
		const duration =
			raw !== null
				? raw.trim()
					? Number(raw)
					: NaN
				: this.hasAttribute("recorded")
					? NaN
					: (this.#running ? Date.now() : this.#finishedAt) - start;
		const text = Number.isFinite(duration)
			? `${(Math.max(0, duration) / 1000).toFixed(1)}${english ? "s" : "초"}`
			: /^\d+(?:\.\d+)?s$/.test(raw || "")
				? raw
				: "";
		this.shadowRoot.querySelector(".ui-tclc-group__time").textContent = text
			? `· ${text}`
			: "";
	}
	#clearTimer() {
		clearInterval(this.#timer);
		this.#timer = undefined;
	}
}

customElements.define("paui-tool-call-group", PauiToolCallGroup);
