"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

type BrushAssetStatus = "loading" | "ready" | "error";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const getReducedMotion = (): boolean => window.matchMedia(reducedMotionQuery).matches;
const getServerReducedMotion = (): null => null;
const subscribeReducedMotion = (listener: () => void): (() => void) => {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", listener);
  return () => { media.removeEventListener("change", listener); };
};

const useBrushReducedMotion = (): boolean | null => useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getServerReducedMotion);

const decodeBrushAsset = async (src: string): Promise<boolean> => {
  const image = new window.Image();
  image.decoding = "async";
  image.src = src;
  try {
    await image.decode();
    return true;
  } catch {
    return false;
  }
};

const useBrushAssetStatus = (primarySrc: string, companionSrc?: string): BrushAssetStatus => {
  const [status, setStatus] = useState<BrushAssetStatus>("loading");

  /** Decode the actual raster assets before exposing an animated mask, including cached SVG images whose load event may precede hydration. */
  useEffect(() => {
    let current = true;
    const assets = companionSrc ? [primarySrc, companionSrc] : [primarySrc];
    void Promise.all(assets.map(decodeBrushAsset)).then((results) => {
      if (current) setStatus(results.every(Boolean) ? "ready" : "error");
    });
    return () => { current = false; };
  }, [primarySrc, companionSrc]);

  return status;
};

export { useBrushReducedMotion, useBrushAssetStatus };
export type { BrushAssetStatus };
