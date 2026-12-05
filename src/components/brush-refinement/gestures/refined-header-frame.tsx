"use client";

import { motion } from "motion/react";
import { HeaderBrushFrame } from "@/components/nav/header/header-brush-frame";
import { cn } from "@/utils/tailwind-util";
import type { BrushGestureProps } from "@/components/brush-refinement/gestures/brush-gesture-types";
import { useBrushAssetStatus, useBrushReducedMotion } from "@/components/brush-refinement/gestures/brush-runtime";

const frameMaskId = "ou-original-header-brush-reveal";
const frameStrokes = [
  { side: "top", path: "M-0.15 0H1.15", delay: 0, duration: 0.38 },
  { side: "right", path: "M1 -0.15V1.15", delay: 0.34, duration: 0.12 },
  { side: "bottom", path: "M1.15 1H-0.15", delay: 0.46, duration: 0.38 },
  { side: "left", path: "M0 1.15V-0.15", delay: 0.8, duration: 0.12 },
];

const RefinedHeaderFrame = ({ variant, motionEnabled, replayKey, className, delay = 0 }: BrushGestureProps) => {
  const status = useBrushAssetStatus("/imgs/header/header-brush-frame-desktop-v1.webp", "/imgs/header/header-brush-frame-mobile-v1.webp");
  const reducedMotion = useBrushReducedMotion();
  const animate = motionEnabled && reducedMotion === false && status === "ready";
  const hideWhileArming = motionEnabled && reducedMotion !== true && (reducedMotion === null || status === "loading");
  const presentationKey = String(replayKey) + (animate ? "-motion" : "-still");

  return (
    <span aria-hidden="true" className={cn("pointer-events-none absolute inset-0 z-0", className)} data-brush-slot="header-frame" data-brush-gesture={variant} data-brush-ready={status === "ready"} data-brush-status={status}>
      <svg aria-hidden="true" focusable="false" width={0} height={0} className="absolute h-0 w-0 overflow-visible">
        <defs>
          <mask id={frameMaskId} x={0} y={0} width={1} height={1} maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
            {!animate ? <rect width={1} height={1} fill="white" /> : <g key={presentationKey} fill="none" stroke="white" strokeWidth={0.28} strokeLinecap="round" data-frame-reveal="four-sides">
              {frameStrokes.map((stroke) => <motion.path key={stroke.side} data-frame-side={stroke.side} d={stroke.path} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: delay + stroke.delay, duration: stroke.duration, ease: [0.42, 0.08, 0.22, 1] }} />)}
            </g>}
          </mask>
        </defs>
      </svg>
      <span className={cn("pointer-events-none absolute inset-0", animate && "[mask-image:url(#ou-original-header-brush-reveal)] [mask-repeat:no-repeat] [mask-size:100%_100%] [-webkit-mask-image:url(#ou-original-header-brush-reveal)] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:100%_100%]", hideWhileArming && "motion-safe:opacity-0")} data-original-frame-pixels>
        <HeaderBrushFrame />
      </span>
      {motionEnabled && <noscript><span className="pointer-events-none absolute inset-0 motion-reduce:hidden"><HeaderBrushFrame /></span></noscript>}
    </span>
  );
};

export { RefinedHeaderFrame };
