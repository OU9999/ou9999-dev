"use client";

import { useId } from "react";
import { cn } from "@/utils/tailwind-util";
import type { BrushGestureProps } from "@/components/brush-refinement/gestures/brush-gesture-types";
import { GrainRevealMask } from "@/components/brush-refinement/gestures/grain-reveal-mask";
import { useBrushAssetStatus, useBrushReducedMotion } from "@/components/brush-refinement/gestures/brush-runtime";

interface WordBrushProps extends BrushGestureProps {
  selection?: boolean;
}

const WordBrush = ({ variant, motionEnabled, replayKey, className, delay = 0, selection = false }: WordBrushProps) => {
  const maskId = useId();
  const source = "/imgs/about/about-brush-underline-v1.webp";
  const status = useBrushAssetStatus(source);
  const reducedMotion = useBrushReducedMotion();
  const animate = motionEnabled && reducedMotion === false && status === "ready";
  const hideWhileArming = motionEnabled && reducedMotion !== true && (reducedMotion === null || status === "loading");

  return (
    <span aria-hidden="true" className={cn("pointer-events-none relative block h-full w-full", className)} data-brush-gesture={variant} data-brush-slot={selection ? "selection" : "underline"} data-brush-ready={status === "ready"} data-brush-status={status}>
    <svg focusable="false" viewBox="0 0 1047 39" preserveAspectRatio={selection ? "xMidYMid meet" : "none"} className={cn("block h-full w-full grayscale", hideWhileArming && "motion-safe:opacity-0")}>
      <defs><GrainRevealMask id={maskId} width={1047} height={39} animate={animate} replayKey={replayKey} delay={delay} duration={selection ? 0.48 : 0.38} pressure={variant === "pressure"} /></defs>
      <image href={source} x={0} y={0} width={1047} height={39} preserveAspectRatio="none" mask={"url(#" + maskId + ")"} />
    </svg>
    {motionEnabled && <noscript><svg focusable="false" viewBox="0 0 1047 39" preserveAspectRatio={selection ? "xMidYMid meet" : "none"} className="pointer-events-none absolute inset-0 h-full w-full grayscale motion-reduce:hidden"><image href={source} x={0} y={0} width={1047} height={39} /></svg></noscript>}
    </span>
  );
};

const RefinedUnderline = (props: BrushGestureProps) => <WordBrush key={props.variant} {...props} />;
const RefinedSelectionBrush = (props: BrushGestureProps) => <WordBrush key={props.variant} {...props} selection />;

export { RefinedUnderline, RefinedSelectionBrush };
