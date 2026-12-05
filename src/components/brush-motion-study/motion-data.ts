import type { BrushMotionMode, MotionStudyView } from "@/components/brush-motion-study/motion-types";

interface MotionStudyEntry {
  id: BrushMotionMode;
  name: string;
  description: string;
  review?: string;
}

const motionStudies: MotionStudyEntry[] = [
  { id: "front", name: "현재 전진면", description: "기준 · 거친 경계 하나로 원본을 드러냄" },
  { id: "raked-bristles", name: "갈라지는 모끝", description: "가는 붓털이 조금 다른 시점에 닿아 흔적을 남김", review: "우선 비교 · 가는 모끝과 접촉 시차가 보임" },
  { id: "pressure-roll", name: "눌러 돌리기", description: "접촉 폭과 압력이 변하며 안료가 쌓임", review: "연구안 · 중간 경계가 아직 단단함" },
  { id: "lift-turn", name: "비틀어 떼기", description: "접촉 방향을 틀고 힘을 빼며 잔모로 끝냄", review: "연구안 · 회전보다 절단면이 앞서 보일 수 있음" },
  { id: "dry-skip", name: "마른 끊김", description: "표면에 걸린 획이 끊겼다 다시 이어짐", review: "비교 후보 · 끊긴 결이 뒤에 남았다 이어짐" },
  { id: "grain-catch", name: "종이결에 걸림", description: "원본 안료결이 조금 다른 시점에 붙어 남음", review: "연구안 · 줄무늬는 줄었지만 부착 차이는 미세함" },
  { id: "dab-drag", name: "짚고 끌기", description: "서로 겹치는 몇 번의 접촉으로 한 획을 만듦", review: "연구안 · 짚은 패치가 도장처럼 보일 수 있음" },
];

const motionViews: { id: MotionStudyView; name: string }[] = [{ id: "home", name: "홈" }, { id: "about", name: "About" }];
const motionPreviewSamples = motionStudies.flatMap((study) => motionViews.map((view) => ({ id: study.id + "-" + view.id, mode: study.id, view: view.id })));
const getMotionPreviewPath = (mode: BrushMotionMode, view: MotionStudyView): string => "/test/brush-motion/preview/" + mode + "-" + view;

export { motionStudies, motionViews, motionPreviewSamples, getMotionPreviewPath };
export type { MotionStudyEntry };
