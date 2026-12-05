"use client";

import type { BrushMotionMode } from "@/components/brush-motion-study/motion-types";
import { BrushMotionPaint } from "@/components/brush-motion-study/brush-motion-paint";
import { useMotionStudyProgress } from "@/components/brush-motion-study/motion-progress-context";

interface StudyBrushSlotProps { mode: BrushMotionMode; }

const StudyHomeBrush = ({ mode }: StudyBrushSlotProps) => {
  const progress = useMotionStudyProgress();
  return <BrushMotionPaint mode={mode} progress={progress} />;
};

const StudyAboutBrush = ({ mode }: StudyBrushSlotProps) => {
  const progress = useMotionStudyProgress();
  return <div aria-hidden="true" className="pointer-events-none mt-6 block w-full" data-testid="about-brush-reveal-layer">
    <div className="relative hidden aspect-[620/911] w-[224px] opacity-[0.72] lg:block" data-testid="about-brush-layer-desktop"><BrushMotionPaint mode={mode} progress={progress} vertical /></div>
    <div className="relative block aspect-[4/1] w-[min(100%,272px)] opacity-[0.78] lg:hidden" data-testid="about-brush-layer-mobile"><BrushMotionPaint mode={mode} progress={progress} /></div>
  </div>;
};

export { StudyHomeBrush, StudyAboutBrush };
