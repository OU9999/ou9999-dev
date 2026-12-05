type BrushStudyVariant = "current" | "pressure" | "afterstroke";
type BrushStudyView = "home" | "about" | "reading";

interface BrushSample { id: string; variant: BrushStudyVariant; view: BrushStudyView; }

const brushVariants: { id: BrushStudyVariant; name: string; description: string }[] = [
  { id: "current", name: "현재", description: "현재 실제 블로그와 원본 붓질" },
  { id: "pressure", name: "압력과 들림", description: "같은 계열의 안료 압력 정점과 갈라진 모끝" },
  { id: "afterstroke", name: "마른 덧획", description: "원본 획 위에 늦게 닿는 짧은 마른 안료" },
];
const brushViews: { id: BrushStudyView; name: string }[] = [{ id: "home", name: "홈" }, { id: "about", name: "About" }, { id: "reading", name: "글 읽기" }];
const brushSamples: BrushSample[] = brushVariants.flatMap((variant) => brushViews.map((view) => ({ id: variant.id + "-" + view.id, variant: variant.id, view: view.id })));
const getBrushPreviewPath = (variant: BrushStudyVariant, view: BrushStudyView): string => "/test/brush-refinement/preview/" + variant + "-" + view;

export { brushVariants, brushViews, brushSamples, getBrushPreviewPath };
export type { BrushStudyVariant, BrushStudyView };
