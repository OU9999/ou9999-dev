"use client";

import { useId } from "react";
import { cn } from "@/utils/tailwind-util";
import type { BrushGestureProps } from "@/components/brush-refinement/gestures/brush-gesture-types";
import { GrainRevealMask } from "@/components/brush-refinement/gestures/grain-reveal-mask";
import { useBrushAssetStatus, useBrushReducedMotion } from "@/components/brush-refinement/gestures/brush-runtime";

const originalHomeBrush = "/imgs/header/home-brush-hard-chalk-steel-v1.png";
const pressureHomeBrush = "/imgs/brush-refinement/pressure-lift-v3.webp";
const returnPassBrush = "/imgs/brush-refinement/return-pass-v3.webp";

const HomeStroke = ({ variant, motionEnabled, replayKey, className, delay = 0 }: BrushGestureProps) => {
  const maskId = useId();
  const returnMaskId = useId();
  const withReturn = variant === "afterstroke";
  const primarySrc = withReturn ? originalHomeBrush : pressureHomeBrush;
  const status = useBrushAssetStatus(primarySrc, withReturn ? returnPassBrush : undefined);
  const reducedMotion = useBrushReducedMotion();
  const animate = motionEnabled && reducedMotion === false && status === "ready";
  const hideWhileArming = motionEnabled && reducedMotion !== true && (reducedMotion === null || status === "loading");
  const failed = status === "error";
  const primaryOpacity = withReturn || failed ? 1 : 0.83;

  return (
    <div aria-hidden="true" className={cn("pointer-events-none relative aspect-[4/1] w-full", className)} data-brush-gesture={variant} data-brush-slot="home" data-brush-ready={status === "ready"} data-brush-status={status}>
      <svg focusable="false" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMid meet" className={cn("block h-full w-full overflow-visible grayscale brightness-110", hideWhileArming && "motion-safe:opacity-0")}>
        <defs>
          <GrainRevealMask id={maskId} width={1600} height={400} animate={animate} replayKey={replayKey} delay={delay} duration={withReturn ? 0.86 : 1.08} pressure={!withReturn} />
          {withReturn && !failed && <GrainRevealMask id={returnMaskId} width={1600} height={400} animate={animate} replayKey={replayKey} delay={delay + 0.67} duration={0.64} reverse pressure={false} />}
        </defs>
        <image href={failed ? originalHomeBrush : primarySrc} x={0} y={0} width={1600} height={400} preserveAspectRatio="xMidYMid meet" mask={"url(#" + maskId + ")"} opacity={primaryOpacity} data-brush-paint="main" />
        {withReturn && !failed && <image href={returnPassBrush} x={0} y={0} width={1600} height={400} preserveAspectRatio="xMidYMid meet" mask={"url(#" + returnMaskId + ")"} opacity={0.66} data-brush-paint="return" />}
      </svg>
      {motionEnabled && <noscript><svg focusable="false" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMid meet" className="pointer-events-none absolute inset-0 h-full w-full grayscale brightness-110 motion-reduce:hidden"><image href={primarySrc} x={0} y={0} width={1600} height={400} opacity={primaryOpacity} />{withReturn && <image href={returnPassBrush} x={0} y={0} width={1600} height={400} opacity={0.66} />}</svg></noscript>}
    </div>
  );
};

const RefinedHomeBrush = (props: BrushGestureProps) => <HomeStroke key={props.variant} {...props} />;

export { RefinedHomeBrush };
