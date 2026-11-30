// Generated from src/affika-step-list.js. Run bun run build:distribution.
/**
 * <paui-step-list> shows the supplied steps in their original order.
 * Set .steps to records with id, label, state, and optional statusLabel, tone,
 * description, icon, detail, tool, group, took (milliseconds), duration (display text),
 * and action: "open" (emits paui-step-open with detail { id }).
 * Host-owned slot="detail-<id>" content replaces tool/detail text inside disclosure.
 * Host-owned slot="action-<id>" controls sit beside the primary row control.
 * Adjacent steps with the same nonempty group string get a parallel group marker.
 * Set .expandedIds to an array to control disclosure, or leave it unset.
 * Accept toggle requests from paui-toggle with detail { id, expanded, expandedIds }.
 */
import { defineWorkflowPrimitives } from "./paui-workflow-primitives.js";

// BEGIN STEP LIST
const stepPresentations = {
	queued: ["neutral", "예정", "Queued"],
	running: ["info", "진행 중", "Running"],
	waiting: ["warning", "확인 필요", "Needs you"],
	paused: ["neutral", "일시정지", "Paused"],
	done: ["success", "완료", "Done"],
	failed: ["danger", "실패", "Failed"],
	stopped: ["neutral", "중지됨", "Stopped"],
	unconfirmed: ["warning", "종료 미확인", "Unconfirmed"],
	unfollowed: ["neutral", "추적 끊김", "Not followed"],
	unknown: ["neutral", "알 수 없음", "Unknown"],
};

function stepPresentation(step, english, labels) {
	const state = Object.hasOwn(stepPresentations, step.state)
		? step.state
		: "unknown";
	const [tone, korean, translated] = stepPresentations[state];
	return {
		tone: step.tone ?? tone,
		label: step.statusLabel || labels[state] || (english ? translated : korean),
	};
}

function hasStepDetails(step) {
	return (
		step.action !== "open" &&
		[step.tool, step.detail].some(
			(value) => typeof value === "string" && value.trim(),
		)
	);
}

function hasStepSlotContent(element) {
	return (
		element.localName !== "slot" ||
		element
			.assignedNodes({ flatten: true })
			.some(
				(node) =>
					node.nodeType === Node.ELEMENT_NODE || node.textContent.trim(),
			)
	);
}

class PauiStepListElement extends HTMLElement {
	static observedAttributes = ["lang", "quiet-success"];

	#steps = [];
	#expanded = new Set();
	#controlled = false;
	#labels = {};
	#items = new Map();
	#previousStatuses = new Map();
	#lastOpened = null;
	#detailObserver = new MutationObserver((mutations) => {
		if (
			mutations.some(
				(mutation) =>
					mutation.target === this ||
					(mutation.type === "attributes" &&
						mutation.target.parentNode === this),
			)
		)
			this.#render();
	});

	constructor() {
		super();
		this.attachShadow({ mode: "open" }).innerHTML = `
			<style>
				:host { display: block; min-inline-size: 0; }
				ul { margin: 0; padding: 0; list-style: none; }
				li { position: relative; margin: 0; min-inline-size: 0; }
				li[data-parallel]::before {
					content: ""; position: absolute; inset-block: 0; inset-inline-start: 0; inline-size: 2px;
					background: var(--paui-border, rgb(128 128 128 / 25%)); pointer-events: none;
				}
				.parallel-group {
					padding: .25em var(--paui-row-padding-inline, var(--paui-space-8, 8px));
					color: var(--paui-muted, inherit); font-size: var(--paui-row-meta-size, .8125rem);
					overflow-wrap: anywhere;
				}
				li:focus-visible { outline: 2px solid var(--paui-focus, #4d8dff); outline-offset: -2px; }
				.step-line { display: contents; }
				.step-line.has-action {
					display: grid; grid-template-columns: minmax(0, 1fr) fit-content(50%);
					align-items: start; column-gap: var(--paui-space-6, 6px);
				}
				.step-line.has-action > paui-disclosure { display: contents; }
				.step-line > paui-row, .step-line > paui-disclosure::part(trigger) { grid-area: 1 / 1; }
				.step-line > paui-disclosure::part(panel) { grid-area: 2 / 1 / auto / -1; }
				.step-actions {
					grid-area: 1 / 2; display: flex; flex-wrap: wrap; align-items: center;
					gap: .25em; min-inline-size: 0;
					min-block-size: var(--paui-row-min-height, var(--paui-control-lg, 32px));
				}
				paui-disclosure::part(trigger) { padding: 0; }
				paui-row[aria-current="step"], paui-row[data-hot] {
					background: var(--paui-subtle, rgb(128 128 128 / 11%));
					border-radius: var(--paui-radius, 7px);
				}
				.step-meta { display: flex; flex-wrap: wrap; align-items: center; gap: .25em .5em; min-inline-size: 0; }
				.open-arrow { flex: none; color: var(--paui-muted, inherit); }
				.open-arrow:dir(rtl) { transform: scaleX(-1); }
				.time { font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
				.icon {
					display: grid; place-items: center; flex: none; inline-size: 1.25em; block-size: 1.25em;
					border-radius: var(--paui-radius-sm, 5px); background: var(--paui-surface, transparent);
				}
				.icon img { inline-size: 100%; block-size: 100%; object-fit: contain; }
				.step-detail {
					margin: 0 .5em .5em; padding: .5em .75em; border-radius: var(--paui-radius, 7px);
					background: var(--paui-surface-raised, transparent);
					color: var(--paui-ink, inherit); min-inline-size: 0; overflow-wrap: anywhere;
				}
				.text-detail { white-space: pre-wrap; }
				::slotted(*) { min-inline-size: 0; max-inline-size: 100%; }
				.empty { margin: 0; color: var(--paui-muted, inherit); }
				[hidden] { display: none !important; }
				[role="status"], .spoken-time, .spoken-status {
					position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden;
					clip-path: inset(50%); white-space: nowrap;
				}
			</style>
			<ul role="list"></ul>
			<p class="empty" hidden></p>
			<span role="status" aria-atomic="true"></span>
		`;
		this.addEventListener("slotchange", () => this.#render());
		this.shadowRoot.addEventListener("keydown", (event) => {
			if (event.key !== "Escape" || event.defaultPrevented) return;
			const focused = event
				.composedPath()
				.find((node) => node.localName === "li")?.dataset.id;
			const open = [...this.#expanded].filter(
				(id) => this.#items.get(id)?.disclosure,
			);
			const id = open.includes(focused)
				? focused
				: open.includes(this.#lastOpened)
					? this.#lastOpened
					: open.at(-1);
			if (id === undefined) return;
			event.preventDefault();
			event.stopPropagation();
			this.#requestToggle(id);
			this.stepControl(id)?.focus();
		});
	}

	connectedCallback() {
		for (const property of ["steps", "labels", "expandedIds"]) {
			if (Object.hasOwn(this, property)) {
				const value = this[property];
				delete this[property];
				this[property] = value;
			}
		}
		this.#detailObserver.observe(this, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ["slot"],
		});
		this.#render();
	}

	disconnectedCallback() {
		this.#detailObserver.disconnect();
	}

	attributeChangedCallback() {
		this.#render();
	}

	get steps() {
		return this.#steps.map((step) => ({ ...step }));
	}

	set steps(steps) {
		this.#steps = (Array.isArray(steps) ? steps : []).map((step, index) => ({
			...step,
			id: String(step?.id ?? `step-${index}`),
		}));
		this.#render();
	}

	get labels() {
		return { ...this.#labels };
	}

	set labels(labels) {
		this.#labels = { ...labels };
		this.#render();
	}

	get expandedIds() {
		return [...this.#expanded];
	}

	set expandedIds(ids) {
		this.#controlled = Array.isArray(ids);
		this.#expanded = new Set(this.#controlled ? ids.map(String) : []);
		this.#render();
	}

	stepControl(id) {
		const record = this.#items.get(String(id));
		return (
			record?.disclosure?.primaryControl ?? record?.row.primaryControl ?? null
		);
	}

	highlightStep(id) {
		for (const [key, item] of this.#items) {
			item.row.toggleAttribute("data-hot", key === id);
		}
	}

	#english() {
		const lang =
			this.closest("[lang]")?.lang ??
			this.getRootNode().host?.closest("[lang]")?.lang;
		return /^en(?:-|$)/i.test(lang ?? "");
	}

	#text(key, korean, english) {
		return this.#labels[key] ?? (this.#english() ? english : korean);
	}

	#duration(step) {
		if (typeof step.duration === "string" && step.duration.trim())
			return step.duration;
		if (!Number.isFinite(step.took) || step.took < 0) return "";
		const seconds = (step.took / 1000).toLocaleString(
			this.#english() ? "en" : "ko",
			{
				maximumFractionDigits: 3,
			},
		);
		return `${seconds}${this.#english() ? "s" : "초"}`;
	}

	#requestToggle(id) {
		const expandedIds = new Set(this.#expanded);
		const expanded = !expandedIds.delete(id);
		if (expanded) expandedIds.add(id);
		const allowed = this.dispatchEvent(
			new CustomEvent("paui-toggle", {
				bubbles: true,
				composed: true,
				cancelable: true,
				detail: { id, expanded, expandedIds: [...expandedIds] },
			}),
		);
		if (!allowed) return;
		if (expanded) this.#lastOpened = id;
		if (!this.#controlled) {
			this.#expanded = expandedIds;
			this.#render();
		}
	}

	#createItem(step, mode, previous) {
		const item = previous?.item ?? document.createElement("li");
		item.dataset.id = step.id;
		const groupMarker = previous?.groupMarker ?? document.createElement("div");
		groupMarker.className = "parallel-group";
		groupMarker.setAttribute("part", "parallel-group");
		groupMarker.setAttribute("aria-hidden", "true");
		groupMarker.hidden = true;
		const line = previous?.line ?? document.createElement("div");
		line.className = "step-line";
		const actionSlot = previous?.actionSlot ?? document.createElement("slot");
		actionSlot.name = `action-${step.id}`;
		actionSlot.className = "step-actions";
		actionSlot.setAttribute("part", "action");
		if (!previous) {
			line.append(actionSlot);
			item.append(groupMarker, line);
		} else {
			(previous.disclosure ?? previous.row).remove();
			previous.spokenTime?.remove();
		}
		const row = document.createElement("paui-row");
		row.setAttribute(
			"exportparts",
			"row, primary, title, title:label, description, meta, icon",
		);
		row.innerHTML = `
			<span slot="icon" class="icon" aria-hidden="true" hidden></span>
			<span class="title"></span>
			<span slot="description" class="description" hidden></span>
			<span slot="meta" class="step-meta">
				<paui-status-badge exportparts="badge, label:status-label"></paui-status-badge><span class="spoken-status" hidden></span><span class="time" part="time" hidden></span>
			</span>`;
		row.addEventListener("pointerenter", (event) => {
			if (event.pointerType !== "touch") this.#pointAtStep(step.id);
		});
		row.addEventListener("pointerleave", (event) => {
			if (event.pointerType !== "touch") this.#pointAtStep(null);
		});
		const record = {
			mode,
			item,
			groupMarker,
			line,
			actionSlot,
			row,
			icon: row.querySelector(".icon"),
			title: row.querySelector(".title"),
			description: row.querySelector(".description"),
			badge: row.querySelector("paui-status-badge"),
			spokenStatus: row.querySelector(".spoken-status"),
			time: row.querySelector(".time"),
		};
		if (mode !== "static") {
			// Keep changing time readable without adding it to the button's accessible name.
			record.time.setAttribute("aria-hidden", "true");
			record.spokenTime = document.createElement("span");
			record.spokenTime.className = "spoken-time";
		}
		if (mode === "open") {
			row.setAttribute("interactive", "");
			const arrow = document.createElement("span");
			arrow.className = "open-arrow";
			arrow.slot = "end";
			arrow.setAttribute("aria-hidden", "true");
			arrow.textContent = "→";
			row.append(arrow);
			row.primaryControl.addEventListener("click", () => {
				this.dispatchEvent(
					new CustomEvent("paui-step-open", {
						bubbles: true,
						composed: true,
						detail: { id: step.id },
					}),
				);
			});
		}
		if (mode !== "disclosure") {
			line.insertBefore(row, actionSlot);
			if (record.spokenTime) item.append(record.spokenTime);
			return record;
		}

		const disclosure = document.createElement("paui-disclosure");
		disclosure.setAttribute("controlled", "");
		disclosure.setAttribute("exportparts", "trigger, indicator, panel");
		row.slot = "summary";
		row.setAttribute("aria-hidden", "true");
		const detail = document.createElement("div");
		detail.className = "step-detail";
		detail.setAttribute("part", "detail");
		detail.setAttribute("role", "region");
		const detailSlot = document.createElement("slot");
		detailSlot.name = `detail-${step.id}`;
		const tool = document.createElement("div");
		const result = document.createElement("div");
		tool.className = result.className = "text-detail";
		detailSlot.append(tool, result);
		detail.append(detailSlot);
		disclosure.append(row, detail);
		disclosure.addEventListener("paui-toggle", (event) => {
			if (event.target !== disclosure) return;
			event.stopPropagation();
			this.#requestToggle(step.id);
		});
		line.insertBefore(disclosure, actionSlot);
		item.append(record.spokenTime);
		return { ...record, disclosure, detail, detailSlot, tool, result };
	}

	#pointAtStep(id) {
		this.dispatchEvent(
			new CustomEvent("paui-step-point", { detail: { id } }),
		);
	}

	#updateItem(record, step, { tone, label }, group, groupStart) {
		const {
			row,
			title,
			description,
			badge,
			spokenStatus,
			time,
			icon,
			disclosure,
			detail,
			spokenTime,
			tool,
			result,
		} = record;
		const groupLabel = group
			? `${this.#text("parallelGroup", "병렬", "Parallel")} · ${group}`
			: "";
		record.item.toggleAttribute("data-parallel", Boolean(group));
		record.groupMarker.hidden = !groupStart;
		if (record.groupMarker.textContent !== groupLabel)
			record.groupMarker.textContent = groupLabel;
		if (groupLabel && record.mode === "static")
			record.item.setAttribute("aria-description", groupLabel);
		else record.item.removeAttribute("aria-description");
		if (step.current) row.setAttribute("aria-current", "step");
		else row.removeAttribute("aria-current");
		const titleText = String(step.label ?? "");
		if (title.textContent !== titleText) title.textContent = titleText;
		const descriptionText = String(step.description ?? "");
		if (description.textContent !== descriptionText)
			description.textContent = descriptionText;
		description.hidden = !description.textContent.trim();
		if (badge.getAttribute("tone") !== tone) badge.setAttribute("tone", tone);
		if (badge.textContent !== label) badge.textContent = label;
		const quiet = step.state === "done" && this.hasAttribute("quiet-success");
		badge.hidden = quiet;
		spokenStatus.hidden = !quiet || record.mode !== "static";
		if (!spokenStatus.hidden && spokenStatus.textContent !== label)
			spokenStatus.textContent = label;
		const duration = this.#duration(step);
		if (time.textContent !== duration) time.textContent = duration;
		time.hidden = !time.textContent;

		if (icon.dataset.src !== (step.icon ?? "")) {
			icon.dataset.src = step.icon ?? "";
			if (step.icon) {
				const image = document.createElement("img");
				image.alt = "";
				image.src = step.icon;
				icon.replaceChildren(image);
			} else icon.replaceChildren();
		}
		icon.hidden = !step.icon;

		if (spokenTime) {
			const elapsed = duration
				? `${this.#text("elapsedTime", "걸린 시간", "Elapsed time")} ${duration}`
				: "";
			if (spokenTime.textContent !== elapsed) spokenTime.textContent = elapsed;
			spokenTime.hidden = !elapsed;
		}
		if (record.mode === "open") {
			const action = this.#text("openStep", "열기", "Open");
			const controlLabel = [
				step.label,
				step.description,
				label,
				groupLabel,
				action,
			]
				.filter(Boolean)
				.join(", ");
			if (row.getAttribute("label") !== controlLabel)
				row.setAttribute("label", controlLabel);
			if (step.current) row.primaryControl.setAttribute("aria-current", "step");
			else row.primaryControl.removeAttribute("aria-current");
		}

		if (disclosure) {
			const expanded = this.#expanded.has(step.id);
			disclosure.expanded = expanded;
			const detailLabel = [step.label, this.#text("details", "상세", "details")]
				.filter(Boolean)
				.join(" ");
			if (detail.getAttribute("aria-label") !== detailLabel)
				detail.setAttribute("aria-label", detailLabel);
			const action = expanded
				? this.#text("closeDetails", "상세 닫기", "Close details")
				: this.#text("openDetails", "상세 열기", "Open details");
			const controlLabel = [
				step.label,
				step.description,
				label,
				groupLabel,
				action,
			]
				.filter(Boolean)
				.join(", ");
			if (disclosure.getAttribute("label") !== controlLabel)
				disclosure.setAttribute("label", controlLabel);
			if (step.current)
				disclosure.primaryControl.setAttribute("aria-current", "step");
			else disclosure.primaryControl.removeAttribute("aria-current");
			const toolText = String(step.tool ?? "");
			if (tool.textContent !== toolText) tool.textContent = toolText;
			tool.hidden = !toolText.trim();
			const resultText = String(step.detail ?? "");
			if (result.textContent !== resultText) result.textContent = resultText;
			result.hidden = !resultText.trim();
		}
	}

	#render() {
		if (!this.isConnected) return;
		defineWorkflowPrimitives();
		const list = this.shadowRoot.querySelector("ul");
		const focusedItem =
			this.shadowRoot.activeElement?.closest("li") ??
			[...this.#items.values()].find((record) =>
				[record.detailSlot, record.actionSlot].some((slot) =>
					slot
						?.assignedElements({ flatten: true })
						.some((element) =>
							element.contains(element.getRootNode().activeElement),
						),
				),
			)?.item;
		const focusedMode =
			focusedItem && this.#items.get(focusedItem.dataset.id)?.mode;
		const namedSlots = new Set(
			[...this.children]
				.filter(hasStepSlotContent)
				.map((element) => element.slot),
		);
		const empty = this.shadowRoot.querySelector(".empty");
		empty.textContent = this.#text(
			"noSteps",
			"아직 실행 단계가 없어요.",
			"No steps yet.",
		);
		empty.hidden = Boolean(this.#steps.length);
		list.hidden = !this.#steps.length;
		const items = new Map();
		const statuses = new Map();
		const announcements = [];
		const english = this.#english();
		for (const [index, step] of this.#steps.entries()) {
			const group =
				typeof step.group === "string" &&
				step.group.trim() &&
				(this.#steps[index - 1]?.group === step.group ||
					this.#steps[index + 1]?.group === step.group)
					? step.group
					: "";
			const groupStart = Boolean(
				group && this.#steps[index - 1]?.group !== group,
			);
			const mode =
				step.action === "open"
					? "open"
					: hasStepDetails(step) || namedSlots.has(`detail-${step.id}`)
						? "disclosure"
						: "static";
			if (mode !== "disclosure" && !this.#controlled)
				this.#expanded.delete(step.id);
			let record = this.#items.get(step.id);
			if (record?.mode !== mode) record = this.#createItem(step, mode, record);
			const hasAction = namedSlots.has(`action-${step.id}`);
			record.line.classList.toggle("has-action", hasAction);
			record.actionSlot.hidden = !hasAction;
			const status = stepPresentation(step, english, this.#labels);
			this.#updateItem(record, step, status, group, groupStart);
			items.set(step.id, record);
			const previous = this.#previousStatuses.get(step.id);
			statuses.set(step.id, { state: step.state, label: status.label });
			if (
				previous &&
				(previous.state !== step.state || previous.label !== status.label)
			)
				announcements.push(`${step.label}: ${status.label}`);
		}
		for (const [id, record] of this.#items) {
			if (items.get(id) !== record) record.item.remove();
		}
		let next = null;
		for (const { item } of [...items.values()].reverse()) {
			if (item.parentNode !== list) list.insertBefore(item, next);
			else if (item.nextElementSibling !== next) {
				if (list.moveBefore) list.moveBefore(item, next);
				// In browsers without moveBefore, move the other rows around the focused row.
				else if (item !== focusedItem) list.insertBefore(item, next);
			}
			next = item;
		}
		if (!this.#controlled) {
			for (const id of this.#expanded) {
				if (!items.has(id)) this.#expanded.delete(id);
			}
		}
		this.#items = items;
		this.#previousStatuses = statuses;
		const replacement = focusedItem && items.get(focusedItem.dataset.id);
		if (
			replacement &&
			(replacement.item !== focusedItem || replacement.mode !== focusedMode) &&
			this.ownerDocument.activeElement === this.ownerDocument.body
		) {
			const control = this.stepControl(focusedItem.dataset.id);
			if (!control) replacement.item.tabIndex = -1;
			(control ?? replacement.item).focus({ preventScroll: true });
		}
		if (announcements.length)
			this.shadowRoot.querySelector('[role="status"]').textContent =
				announcements.join(". ");
	}
}

function defineStepList() {
	if (!customElements.get("paui-step-list"))
		customElements.define("paui-step-list", PauiStepListElement);
}
// END STEP LIST

defineStepList();

export const PauiStepList = customElements.get("paui-step-list");
