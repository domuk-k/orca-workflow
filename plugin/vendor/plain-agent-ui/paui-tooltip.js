// Generated from src/affika-tooltip.js. Run bun run build:distribution.
/**
 * <paui-tooltip>
 * 컨트롤 옆에 잠깐 뜨는 작은 설명.
 * 마우스는 잠깐 머물면 뜨고, 키보드로 포커스를 받으면 바로 뜬다.
 * 화면 가장자리에서는 방향을 뒤집는다.
 *
 * 예: <paui-tooltip label="저장하지 않고 닫아요"><button>닫기</button></paui-tooltip>
 *
 * 속성
 *   label   풍선 안의 문구
 *   side    top | bottom | left | right (기본 top)
 */
export class PauiTooltip extends HTMLElement {
	static get observedAttributes() {
		return ["label", "side"];
	}

	#hoverTimer = null;

	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this.shadowRoot.innerHTML = `
			<style>
				:host { display: inline-block; position: relative; font-family: var(--paui-font, system-ui); }
				slot { display: inline-block; }
				.bubble {
					position: absolute; z-index: 10;
					background: var(--paui-ink, #ededed);
					color: var(--paui-canvas, #101012);
					font-size: 12px; line-height: 1.4;
					padding: 5px 8px; border-radius: 6px;
					white-space: nowrap;
					opacity: 0; pointer-events: none;
					transition: opacity 0.12s ease 0s;
				}
				:host(:hover) .bubble.show,
				:host(:focus-within) .bubble.show { opacity: 1; }
				/* 방향 */
				.bubble.top { bottom: calc(100% + 6px); left: 50%; translate: -50% 0; }
				.bubble.bottom { top: calc(100% + 6px); left: 50%; translate: -50% 0; }
				.bubble.left { right: calc(100% + 6px); top: 50%; translate: 0 -50%; }
				.bubble.right { left: calc(100% + 6px); top: 50%; translate: 0 -50%; }
				@media (prefers-reduced-motion: reduce) { .bubble { transition: none; } }
			</style>
			<slot></slot>
			<span class="bubble top" role="tooltip" hidden></span>
		`;
		this._bubble = this.shadowRoot.querySelector(".bubble");
		this.addEventListener("mouseenter", () => {
			// 마우스는 잠깐 머문 뒤에만 (실수로 지나칠 때마다 뜨지 않게)
			this.#hoverTimer = setTimeout(() => this.#show(), 350);
		});
		this.addEventListener("mouseleave", () => {
			clearTimeout(this.#hoverTimer);
			this.#hide();
		});
		this.addEventListener("focusin", () => this.#show());
		this.addEventListener("focusout", () => this.#hide());
		this.addEventListener("keydown", (e) => {
			if (e.key === "Escape") this.#hide();
		});
	}

	attributeChangedCallback() {
		this.#sync();
	}

	connectedCallback() {
		this.#sync();
	}

	disconnectedCallback() {
		clearTimeout(this.#hoverTimer);
	}

	#sync() {
		this._bubble.textContent = this.getAttribute("label") ?? "";
		const side = this.getAttribute("side");
		this._bubble.className = `bubble ${["top", "bottom", "left", "right"].includes(side) ? side : "top"}`;
		if (!this._bubble.hidden) this._bubble.classList.add("show");
	}

	#show() {
		this.#sync();
		if (!this._bubble.textContent) return;
		this._bubble.hidden = false;
		const rect = this._bubble.getBoundingClientRect();
		const side = this._bubble.classList[1];
		const opposite = {
			top: rect.top < 4 ? "bottom" : null,
			bottom: rect.bottom > innerHeight - 4 ? "top" : null,
			left: rect.left < 4 ? "right" : null,
			right: rect.right > innerWidth - 4 ? "left" : null,
		}[side];
		if (opposite) this._bubble.classList.replace(side, opposite);
		this._bubble.classList.add("show");
	}

	#hide() {
		clearTimeout(this.#hoverTimer);
		this._bubble.classList.remove("show");
		this._bubble.hidden = true;
	}
}

customElements.define("paui-tooltip", PauiTooltip);
