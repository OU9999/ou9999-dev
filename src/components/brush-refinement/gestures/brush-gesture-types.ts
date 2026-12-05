type BrushGestureVariant = "pressure" | "afterstroke";

interface BrushGestureProps {
  variant: BrushGestureVariant;
  motionEnabled: boolean;
  replayKey: number;
  className?: string;
  delay?: number;
}

export type { BrushGestureVariant, BrushGestureProps };
