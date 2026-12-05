"use client";

import { useId } from "react";
import { cn } from "@/utils/tailwind-util";
import type { BrushMotionPaintProps } from "@/components/brush-motion-study/motion-types";
import { clamp01 } from "@/components/brush-motion-study/motion-math";
import { PreviousFrontMask } from "@/components/brush-motion-study/previous-front-mask";
import { RakedBristlesMask, PressureRollMask, LiftTurnMask } from "@/components/brush-motion-study/bristle-masks";
import { DrySkipMask, GrainCatchMask, DabDragMask } from "@/components/brush-motion-study/deposit-masks";

const masks = {
  front: PreviousFrontMask,
  "raked-bristles": RakedBristlesMask,
  "pressure-roll": PressureRollMask,
  "lift-turn": LiftTurnMask,
  "dry-skip": DrySkipMask,
  "grain-catch": GrainCatchMask,
  "dab-drag": DabDragMask,
};

const BrushMotionPaint = ({ mode, progress, vertical = false, className }: BrushMotionPaintProps) => {
  const maskId = useId();
  const fadeId = useId();
  const width = vertical ? 620 : 1600;
  const height = vertical ? 911 : 400;
  const phase = clamp01(progress);
  const Mask = masks[mode];
  const source = vertical ? "/imgs/about/about-brush-left.png" : "/imgs/header/home-brush-hard-chalk-steel-v1.png";

  return <svg aria-hidden="true" focusable="false" viewBox={"0 0 " + width + " " + height} preserveAspectRatio="xMidYMid meet" className={cn("pointer-events-none block w-full overflow-visible grayscale brightness-110", vertical ? "aspect-[620/911] h-full" : "aspect-[4/1]", className)} data-motion-mode={mode} data-motion-progress={phase.toFixed(4)} data-motion-orientation={vertical ? "vertical" : "horizontal"}>
    <defs>
      <Mask id={maskId} progress={phase} width={width} height={height} vertical={vertical} />
      {vertical && <><linearGradient id={fadeId} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="white" /><stop offset="82%" stopColor="white" /><stop offset="100%" stopColor="white" stopOpacity={0} /></linearGradient><mask id={fadeId + "-mask"} x={0} y={0} width={width} height={height} maskUnits="userSpaceOnUse"><rect width={width} height={height} fill={"url(#" + fadeId + ")"} /></mask></>}
    </defs>
    <g mask={vertical ? "url(#" + fadeId + "-mask)" : undefined}><image href={source} x={0} y={0} width={width} height={height} mask={"url(#" + maskId + ")"} /></g>
  </svg>;
};

export { BrushMotionPaint };
