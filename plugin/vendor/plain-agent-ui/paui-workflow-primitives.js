// Generated from src/affika-workflow-primitives.js. Run bun run build:distribution.
/**
 * Convenience entry for loading the three standalone workflow primitives.
 */

import { defineDisclosure } from "./paui-disclosure.js";
import { defineRow } from "./paui-row.js";
import { defineStatusBadge } from "./paui-status-badge.js";

export { PauiDisclosure } from "./paui-disclosure.js";
export { PauiRow } from "./paui-row.js";
export { PauiStatusBadge } from "./paui-status-badge.js";

export function defineWorkflowPrimitives() {
	defineStatusBadge();
	defineRow();
	defineDisclosure();
}
