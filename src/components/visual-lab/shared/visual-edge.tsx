"use client";

import type { VisualFrameProps, VisualSystem } from "@/components/visual-lab/shared/visual-types";
import { cn } from "@/utils/tailwind-util";

interface VisualEdgeProps extends VisualFrameProps { system: VisualSystem; }

const VisualEdge = ({ system, className, ...props }: VisualEdgeProps) => {
  const Frame = system.Frame;
  if (!Frame) return null;
  return <Frame {...props} className={cn("pointer-events-none absolute inset-0 -z-10 h-full w-full", className)} />;
};

export { VisualEdge };
