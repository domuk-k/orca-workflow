// Generated from src/affika-skeleton.js. Run bun run build:distribution.
/**
 * <paui-skeleton>
 * 내용이 올 자리를 같은 크기의 회색 조각으로 보여준다.
 * 전체에 같은 박자로 빛이 훑고 지나간다.
 *
 * 속성
 *   w, h     너비·높이 (px나 % 같은 단위까지)
 *   shape    text | circle | rect (기본 rect)
 *   lines    shape="text"일 때 줄 수
 *
 * 예: <paui-skeleton shape="text" lines="3"></paui-skeleton>
 */
export class PauiSkeleton extends HTMLElement {
	static get observedAttributes() {
		return ["w", "h", "shape", "lines"];
	}

	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this.shadowRoot.innerHTML = `
			<style>
				:host { display: block; font-family: var(--paui-font, system-ui); }
				.wrap {
					display: grid;
					gap: 8px;
					position: relative;
					overflow: hidden;
				}
				.piece {
					background: linear-gradient(
						100deg,
						var(--paui-surface-raised, #1f1f22) 40%,
						color-mix(in srgb, var(--paui-border-strong, #3a3a40) 55%, transparent) 50%,
						var(--paui-surface-raised, #1f1f22) 60%
					);
					background-size: 200% 100%;
					animation: sheen 1.4s ease-in-out infinite;
					border-radius: var(--paui-radius-sm, 5px);
					width: var(--piece-w, 100%);
					height: var(--piece-h, 14px);
				}
				.piece.circle { border-radius: 50%; }
				@keyframes sheen { to { background-position: -200% 0; } }
				@media (prefers-reduced-motion: reduce) {
					.piece { animation: none; }
				}
			</style>
			<div class="wrap" role="status" aria-label="내용을 불러오는 중"></div>
		`;
		this._wrap = this.shadowRoot.querySelector(".wrap");
	}

	attributeChangedCallback() {
		this.#render();
	}

	connectedCallback() {
		this.#render();
	}

	#render() {
		const shape = this.getAttribute("shape") ?? "rect";
		const w = this.getAttribute("w");
		const h = this.getAttribute("h");
		const lines =
			shape === "text"
				? Math.max(1, Number(this.getAttribute("lines")) || 3)
				: 1;
		this._wrap.textContent = "";
		for (let i = 0; i < lines; i += 1) {
			const piece = document.createElement("span");
			piece.className = `piece${shape === "circle" ? " circle" : ""}`;
			const last = shape === "text" && i === lines - 1 && !w;
			piece.style.setProperty("--piece-w", last ? "60%" : (w ?? "100%"));
			piece.style.setProperty(
				"--piece-h",
				shape === "circle" ? (w ?? h ?? "32px") : (h ?? "14px"),
			);
			this._wrap.append(piece);
		}
	}
}

customElements.define("paui-skeleton", PauiSkeleton);
