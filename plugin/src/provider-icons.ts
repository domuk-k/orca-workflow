import claude from "@lobehub/icons-static-svg/icons/claude-color.svg" with {
  type: "text",
};
import gemini from "@lobehub/icons-static-svg/icons/gemini-color.svg" with {
  type: "text",
};
import openai from "@lobehub/icons-static-svg/icons/openai.svg" with {
  type: "text",
};

const image = (svg: string) => "data:image/svg+xml," + encodeURIComponent(svg);
export const claudeIcon = image(claude);
export const geminiIcon = image(gemini);
export const openaiIcon = image(
  openai.replace('fill="currentColor"', 'fill="black"'),
);

/**
 * The provider of an agent step, from what the run recorded: its agent and its model. Nothing is
 * guessed from the workflow or the run's mode; a step that names neither gets no mark.
 */
export function providerIcon(agent?: string, model?: string) {
  const said = [agent, model].map((value) => value?.toLowerCase() ?? "");
  const is = (test: (value: string) => boolean) => said.some(test);
  if (is((value) => value === "codex" || /^(gpt-|o\d)/.test(value)))
    return openaiIcon;
  if (is((value) => value.startsWith("claude"))) return claudeIcon;
  if (is((value) => value.startsWith("gemini"))) return geminiIcon;
  return undefined;
}
