import type { BrushMotionMode, MotionStudyView } from "@/components/brush-motion-study/motion-types";

interface MotionProgressMessage {
  type: "ou-brush-motion-progress";
  mode: BrushMotionMode;
  view: MotionStudyView;
  progress: number;
}

interface MotionReadyMessage {
  type: "ou-brush-motion-ready";
  sample: string;
}

interface MotionNavigationMessage {
  type: "ou-brush-motion-navigation";
  view: MotionStudyView;
}

export type { MotionProgressMessage, MotionReadyMessage, MotionNavigationMessage };
