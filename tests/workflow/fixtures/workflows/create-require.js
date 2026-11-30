export const meta = { name: "create-require", description: "모듈 로더를 쓰는 옛 스크립트 · 검사는 이것 하나만 막는다" };
const helper = process.getBuiltinModule("module").createRequire(args.helperPath)(args.helperPath);
const brief = JSON.stringify(args.brief);
const found = await parallel(["A", "B"].map((id) => () => agent(`조사 ${id}: ${brief}`, { label: id, phase: id, permissions: "read", schema: helper.collectorSchema })), { minOk: "all" });
const report = await agent(`보고서: ${JSON.stringify(found)}`, { label: "W", phase: "W", permissions: "read", schema: helper.reportSchema });
return helper.finish(report);
