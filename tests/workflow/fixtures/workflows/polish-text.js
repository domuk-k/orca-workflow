export const meta = {
  name: "polish-text",
  description: "짧은 글을 두 가지로 다듬고 더 나은 쪽을 고른다. 에이전트 3번, 웹 검색 없음.",
  input: {
    type: "object",
    properties: {
      text: { type: "string", description: "다듬을 글 (한두 문단)" },
      reader: { type: "string", description: "읽는 사람 (예: 처음 보는 동료)" },
    },
    required: ["text"],
    additionalProperties: false,
  },
};

const text = args.text?.trim();
const reader = args.reader?.trim() || "이 주제를 처음 보는 사람";
if (!text) throw new Error("다듬을 글이 필요합니다.");

// 가장 싼 조합으로 고정한다: Claude Haiku 5.5, 추론 강도 low.
const worker = { agent: "claude", model: "claude-haiku-5-5", effort: "low" };
const object = (properties) => ({
  type: "object", properties, required: Object.keys(properties), additionalProperties: false,
});
const rule = "아래 글만 보고 답한다. 파일을 읽거나 웹을 검색하지 않고, 완료 보고 외의 명령을 실행하지 않는다.";
const draftSchema = object({ text: { type: "string" } });

phase("다듬기");
const [shorter, plainer] = await parallel(
  [
    () => agent(
      `${rule}\n읽는 사람: ${reader}\n뜻을 바꾸지 않고 길이를 절반 이하로 줄인다.\n\n글:\n${text}`,
      { label: "짧게", schema: draftSchema, ...worker },
    ),
    () => agent(
      `${rule}\n읽는 사람: ${reader}\n뜻을 바꾸지 않고 쉬운 말로 다시 쓴다. 전문 용어는 풀어 쓴다.\n\n글:\n${text}`,
      { label: "쉽게", schema: draftSchema, ...worker },
    ),
  ],
  { minOk: "all" },
);

phase("고르기");
const choice = await agent(
  `${rule}\n읽는 사람: ${reader}\n두 후보 중 읽는 사람에게 더 나은 쪽을 고르고 이유를 한 문장으로 쓴다.\n\n원문:\n${text}\n\n후보 "짧게":\n${shorter.text}\n\n후보 "쉽게":\n${plainer.text}`,
  {
    label: "고르기",
    schema: object({ pick: { type: "string", enum: ["짧게", "쉽게"] }, reason: { type: "string" } }),
    ...worker,
  },
);

const picked = choice.pick === "짧게" ? shorter.text : plainer.text;
return {
  deliverables: [{
    filename: "polished.md",
    markdown: [
      "# 다듬은 글",
      "",
      picked,
      "",
      `고른 쪽은 "${choice.pick}"이다. ${choice.reason}`,
      "",
      "## 후보",
      "",
      "### 짧게",
      "",
      shorter.text,
      "",
      "### 쉽게",
      "",
      plainer.text,
      "",
      "## 원문",
      "",
      text,
      "",
    ].join("\n"),
  }],
};
