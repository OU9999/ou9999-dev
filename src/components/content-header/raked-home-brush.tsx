"use client";

import { useId } from "react";
import { preload } from "react-dom";
import { RakedBristlesMask } from "@/components/brush-motion-study/bristle-masks";
import { useMotionTimeline } from "@/components/brush-motion-study/use-motion-timeline";
import { useBrushAssetStatus, useBrushReducedMotion } from "@/components/brush-refinement/gestures/brush-runtime";

const source = "/imgs/header/home-brush-hard-chalk-steel-v1.png";

const RakedHomeBrush = () => {
  preload(source, { as: "image" });
  const maskId = useId();
  const status = useBrushAssetStatus(source);
  const reducedMotion = useBrushReducedMotion();
  const { progress } = useMotionTimeline({ ready: status === "ready", reducedMotion, duration: 850 });
  const phase = reducedMotion || status === "error" ? 1 : progress;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1600 400"
      className="pointer-events-none block aspect-[4/1] w-full grayscale brightness-110"
      data-testid="home-brush-mark"
    >
      <defs>
        <RakedBristlesMask id={maskId} progress={phase} width={1600} height={400} />
      </defs>
      <image
        href={source}
        width={1600}
        height={400}
        mask={phase < 1 ? "url(#" + maskId + ")" : undefined}
        className="motion-reduce:[mask:none] [@media(scripting:none)]:[mask:none]"
      />
    </svg>
  );
};

export { RakedHomeBrush };
