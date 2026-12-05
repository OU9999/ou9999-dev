"use client";

import { useId } from "react";
import { cn } from "@/utils/tailwind-util";
import type { BrushGestureProps } from "@/components/brush-refinement/gestures/brush-gesture-types";
import { GrainRevealMask } from "@/components/brush-refinement/gestures/grain-reveal-mask";
import { RefinedHomeBrush } from "@/components/brush-refinement/gestures/refined-home-brush";
import { useBrushAssetStatus, useBrushReducedMotion } from "@/components/brush-refinement/gestures/brush-runtime";

const VerticalAboutStroke = ({ variant, motionEnabled, replayKey, className, delay = 0 }: BrushGestureProps) => {
  const revealId = useId();
  const fadeId = useId();
  const source = "/imgs/about/about-brush-left.png";
  const status = useBrushAssetStatus(source);
  const reducedMotion = useBrushReducedMotion();
  const animate = motionEnabled && reducedMotion === false && status === "ready";
  const hideWhileArming = motionEnabled && reducedMotion !== true && (reducedMotion === null || status === "loading");

  return (
    <div aria-hidden="true" className={cn("pointer-events-none relative h-full w-full", className)} data-brush-gesture={variant} data-brush-slot="about-vertical" data-brush-ready={status === "ready"} data-brush-status={status}>
    <svg focusable="false" viewBox="0 0 620 911" preserveAspectRatio="xMidYMid meet" className={cn("block h-full w-full grayscale brightness-110", hideWhileArming && "motion-safe:opacity-0")}>
      <defs>
        <GrainRevealMask id={revealId} width={620} height={911} animate={animate} replayKey={replayKey} delay={delay} duration={variant === "pressure" ? 1.12 : 0.96} pressure={variant === "pressure"} vertical />
        <linearGradient id={fadeId} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="white" /><stop offset="82%" stopColor="white" /><stop offset="100%" stopColor="white" stopOpacity={0} /></linearGradient>
        <mask id={fadeId + "-mask"} x={0} y={0} width={620} height={911} maskUnits="userSpaceOnUse"><rect width={620} height={911} fill={"url(#" + fadeId + ")"} /></mask>
      </defs>
      <g mask={"url(#" + fadeId + "-mask)"}><image href={source} x={0} y={0} width={620} height={911} preserveAspectRatio="xMidYMid meet" mask={"url(#" + revealId + ")"} /></g>
    </svg>
    {motionEnabled && <noscript><svg focusable="false" viewBox="0 0 620 911" preserveAspectRatio="xMidYMid meet" className="pointer-events-none absolute inset-0 h-full w-full grayscale brightness-110 motion-reduce:hidden"><image href={source} x={0} y={0} width={620} height={911} mask={"url(#" + fadeId + "-mask)"} /></svg></noscript>}
    </div>
  );
};

const RefinedAboutBrush = ({ variant, motionEnabled, replayKey, className, delay = 0 }: BrushGestureProps) => (
  <div aria-hidden="true" className={cn("pointer-events-none mt-6 block w-full", className)} data-testid="about-brush-reveal-layer">
    <div className="relative hidden aspect-[620/911] w-[224px] opacity-[0.72] lg:block" data-testid="about-brush-layer-desktop"><VerticalAboutStroke key={variant} variant={variant} motionEnabled={motionEnabled} replayKey={replayKey} delay={delay} /></div>
    <div className="relative block aspect-[4/1] w-[min(100%,272px)] opacity-[0.78] lg:hidden" data-testid="about-brush-layer-mobile"><RefinedHomeBrush variant={variant} motionEnabled={motionEnabled} replayKey={replayKey} delay={delay} /></div>
  </div>
);

export { RefinedAboutBrush };
