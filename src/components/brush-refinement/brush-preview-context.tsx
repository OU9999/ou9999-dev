"use client";

import { createContext, useContext, type RefObject } from "react";

interface BrushPreviewState {
  motionEnabled: boolean;
  replayKey: number;
  scrollRef: RefObject<HTMLDivElement | null>;
}

const BrushPreviewContext = createContext<BrushPreviewState | null>(null);
const useBrushPreview = (): BrushPreviewState => {
  const state = useContext(BrushPreviewContext);
  if (!state) throw new Error("Brush preview gesture requires its preview context.");
  return state;
};

export { BrushPreviewContext, useBrushPreview };
