// Generated from src/affika-code-block.js. Run bun run build:distribution.
/** Text-only code viewer. Set .value to the file contents and wrap for line wrapping. */
export class PauiCodeBlock extends HTMLElement {
	static observedAttributes = ["wrap", "hide-toolbar", "lang", "label"];

	#value = "";
	#labels = {};
	#feedback = "";
	#copyAttempt;
	#copy;
	#wrap;
	#pre;
	#code;
	#status;

	constructor() {
		super();
		this.attachShadow({ mode: "open" }).innerHTML = `
			<style>
				:host { display: block; min-inline-size: 0; color: var(--paui-ink, inherit); }
				[part="toolbar"] {
					display: flex;
					flex-wrap: wrap;
					align-items: center;
					gap: .375rem;
					margin-block-end: .5rem;
				}
				button {
					max-inline-size: 100%;
					min-block-size: var(--paui-row-min-height, 2rem);
					padding: .2em var(--paui-row-padding-inline, .5rem);
					border: 1px solid var(--paui-border, currentColor);
					border-radius: var(--paui-radius, .375rem);
					background: transparent;
					color: inherit;
					font: inherit;
					font-size: var(--paui-row-meta-size, .8125rem);
					overflow-wrap: anywhere;
					cursor: pointer;
				}
				button[aria-pressed="true"] { background: var(--paui-subtle, rgb(128 128 128 / 16%)); }
				button:disabled { opacity: .6; cursor: default; }
				button:focus-visible, pre:focus-visible {
					outline: 2px solid var(--paui-focus, currentColor);
					outline-offset: 2px;
				}
				pre {
					box-sizing: border-box;
					margin: 0;
					max-inline-size: 100%;
					overflow: auto;
					padding: .625rem var(--paui-row-padding-inline, .75rem);
					border: 1px solid var(--paui-border, transparent);
					border-radius: var(--paui-radius, .375rem);
					background: var(--paui-surface-raised, var(--paui-subtle, transparent));
					font: var(--paui-row-font-size, .875rem)/1.5 var(--paui-mono, ui-monospace, monospace);
					white-space: pre;
				}
				code { font: inherit; }
				:host([wrap]) pre { white-space: pre-wrap; overflow-wrap: anywhere; }
				[part="status"] {
					color: var(--paui-muted, inherit);
					font-size: var(--paui-row-meta-size, .8125rem);
					overflow-wrap: anywhere;
				}
				:host([hide-toolbar]) [part="toolbar"] {
					position: absolute;
					inline-size: 1px;
					block-size: 1px;
					margin: -1px;
					overflow: hidden;
					clip-path: inset(50%);
				}
				:host([hide-toolbar]) button { display: none; }
			</style>
			<div part="toolbar">
				<button type="button" part="copy"></button>
				<button type="button" part="wrap" aria-pressed="false"></button>
				<span part="status" role="status"></span>
			</div>
			<pre part="pre" tabindex="0" role="region"><code part="code"></code></pre>
		`;
		this.#copy = this.shadowRoot.querySelector('[part="copy"]');
		this.#wrap = this.shadowRoot.querySelector('[part="wrap"]');
		this.#pre = this.shadowRoot.querySelector("pre");
		this.#code = this.shadowRoot.querySelector("code");
		this.#status = this.shadowRoot.querySelector('[part="status"]');
		this.#copy.addEventListener("click", () => this.copy());
		this.#wrap.addEventListener("click", () => this.toggleAttribute("wrap"));

		for (const property of ["value", "labels", "wrap"]) {
			if (!Object.hasOwn(this, property)) continue;
			const value = this[property];
			delete this[property];
			this[property] = value;
		}
	}

	connectedCallback() {
		this.#render();
	}

	disconnectedCallback() {
		this.#copyAttempt = undefined;
		this.#feedback = "";
	}

	attributeChangedCallback() {
		this.#render();
	}

	get value() {
		return this.#value;
	}

	set value(value) {
		const text = String(value ?? "");
		if (this.#value === text) return;
		this.#value = text;
		this.#code.textContent = text;
		this.#copyAttempt = undefined;
		this.#feedback = "";
		this.#render();
	}

	get labels() {
		return { ...this.#labels };
	}

	set labels(labels) {
		this.#labels = { ...labels };
		this.#render();
	}

	get wrap() {
		return this.hasAttribute("wrap");
	}

	set wrap(wrap) {
		this.toggleAttribute("wrap", Boolean(wrap));
	}

	#render() {
		const lang =
			this.closest("[lang]")?.lang ??
			this.getRootNode().host?.closest("[lang]")?.lang;
		const labels = {
			...(/^en(?:-|$)/i.test(lang ?? "")
				? {
						code: "File contents",
						copy: "Copy",
						wrap: "Wrap lines",
						copied: "Copied",
						copyFailed: "Could not copy",
					}
				: {
						code: "파일 내용",
						copy: "복사",
						wrap: "줄바꿈",
						copied: "복사했어요",
						copyFailed: "복사하지 못했어요",
					}),
			...this.#labels,
		};
		this.#pre.setAttribute(
			"aria-label",
			this.getAttribute("label") || labels.code,
		);
		this.#copy.textContent = labels.copy;
		this.#copy.disabled = !this.#value.length;
		this.#wrap.textContent = labels.wrap;
		this.#wrap.setAttribute("aria-pressed", String(this.hasAttribute("wrap")));
		this.#status.textContent = labels[this.#feedback] ?? "";
	}

	async copy() {
		if (!this.isConnected || !this.#value.length) return false;
		const attempt = Symbol();
		this.#copyAttempt = attempt;
		this.#feedback = "";
		this.#render();
		let feedback;
		try {
			await navigator.clipboard.writeText(this.#value);
			feedback = "copied";
		} catch {
			feedback = "copyFailed";
		}
		if (this.#copyAttempt !== attempt) return false;
		this.#feedback = feedback;
		this.#render();
		return feedback === "copied";
	}
}

if (!customElements.get("paui-code-block"))
	customElements.define("paui-code-block", PauiCodeBlock);
