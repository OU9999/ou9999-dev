"use client";

import { RefinedHomeBrush } from "@/components/brush-refinement/gestures/refined-home-brush";
import { RefinedAboutBrush } from "@/components/brush-refinement/gestures/refined-about-brush";
import { RefinedUnderline, RefinedSelectionBrush } from "@/components/brush-refinement/gestures/refined-word-brush";
import { RefinedHeaderFrame } from "@/components/brush-refinement/gestures/refined-header-frame";
import type { BrushGestureVariant } from "@/components/brush-refinement/gestures/brush-gesture-types";
import { useBrushPreview } from "@/components/brush-refinement/brush-preview-context";

interface BrushSlotProps { variant: BrushGestureVariant; index?: number; }

const HomeBrushSlot = ({ variant }: BrushSlotProps) => {
  const { motionEnabled, replayKey } = useBrushPreview();
  return <RefinedHomeBrush variant={variant} motionEnabled={motionEnabled} replayKey={replayKey} />;
};
const AboutBrushSlot = ({ variant }: BrushSlotProps) => {
  const { motionEnabled, replayKey } = useBrushPreview();
  return <RefinedAboutBrush variant={variant} motionEnabled={motionEnabled} replayKey={replayKey} />;
};
const UnderlineBrushSlot = ({ variant, index = 0 }: BrushSlotProps) => {
  const { motionEnabled, replayKey } = useBrushPreview();
  const delays = variant === "pressure" ? [0.26, 0.38, 0.5, 0.78] : [0.36, 0.48, 0.6, 0.86];
  return <span aria-hidden="true" className="pointer-events-none absolute bottom-[-1px] left-0 h-[3px] w-full opacity-[0.68]"><RefinedUnderline variant={variant} motionEnabled={motionEnabled} replayKey={replayKey} delay={delays[index]} /></span>;
};
const SelectionBrushSlot = ({ variant }: BrushSlotProps) => {
  const { motionEnabled, replayKey } = useBrushPreview();
  return <RefinedSelectionBrush variant={variant} motionEnabled={motionEnabled} replayKey={replayKey} className="absolute bottom-1 left-1/2 h-3 w-[72px] -translate-x-1/2 opacity-80" />;
};
const HeaderFrameSlot = ({ variant }: BrushSlotProps) => {
  const { motionEnabled, replayKey } = useBrushPreview();
  return <RefinedHeaderFrame variant={variant} motionEnabled={motionEnabled} replayKey={replayKey} />;
};

export { HomeBrushSlot, AboutBrushSlot, UnderlineBrushSlot, SelectionBrushSlot, HeaderFrameSlot };
