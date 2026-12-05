type BrushMotionMode = "front" | "raked-bristles" | "pressure-roll" | "lift-turn" | "dry-skip" | "grain-catch" | "dab-drag";
type MotionStudyView = "home" | "about";

interface BrushMaskProps {
  id: string;
  progress: number;
  width: number;
  height: number;
  vertical?: boolean;
}

interface BrushMotionPaintProps {
  mode: BrushMotionMode;
  progress: number;
  vertical?: boolean;
  className?: string;
}

export type { BrushMotionMode, MotionStudyView, BrushMaskProps, BrushMotionPaintProps };
