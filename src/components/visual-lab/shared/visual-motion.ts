"use client";

import { useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

const subscribeToMotion = (notify: () => void): (() => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", notify);
  return () => { media.removeEventListener("change", notify); };
};

const readMotionPreference = (): boolean => window.matchMedia(motionQuery).matches;
const readServerMotionPreference = (): null => null;

/** Keep server markup and initial hydration identical; animate only after the real browser preference is known. */
const useVisualReducedMotion = (): boolean | null => useSyncExternalStore(
  subscribeToMotion,
  readMotionPreference,
  readServerMotionPreference
);

export { useVisualReducedMotion };
