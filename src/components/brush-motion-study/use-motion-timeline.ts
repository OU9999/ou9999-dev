"use client";

import { useEffect, useRef, useState } from "react";

interface MotionTimelineOptions {
  ready: boolean;
  reducedMotion: boolean | null;
  duration?: number;
}

const useMotionTimeline = ({ ready, reducedMotion, duration = 2200 }: MotionTimelineOptions) => {
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [pending, setPending] = useState(true);
  const progressRef = useRef(0);

  const requestPlay = (): void => {
    if (reducedMotion !== false) return;
    progressRef.current = 0;
    setProgress(0);
    setPlaying(false);
    setPending(true);
  };

  const pause = (): void => {
    setPlaying(false);
    setPending(false);
  };

  const resume = (): void => {
    if (reducedMotion !== false) return;
    if (progressRef.current >= 1) {
      requestPlay();
      return;
    }
    setPending(true);
  };

  const seek = (value: number): void => {
    const next = Math.max(0, Math.min(1, value));
    progressRef.current = next;
    setProgress(next);
    setPlaying(false);
    setPending(false);
  };

  /** System motion reduction starts at the completed snapshot; a later explicit scrub remains a static user-selected phase. */
  useEffect(() => {
    if (reducedMotion === true) {
      progressRef.current = 1;
      setProgress(1);
      setPlaying(false);
      setPending(false);
    }
  }, [reducedMotion]);

  /** Arm only after both the actual raster and the selected blog preview are ready. */
  useEffect(() => {
    if (!ready || reducedMotion !== false || !pending) return;
    setPlaying(true);
    setPending(false);
  }, [ready, reducedMotion, pending]);

  /** Advance one finite linear clock; a readiness pause resumes from the held phase instead of counting time spent loading an iframe. */
  useEffect(() => {
    if (!playing || !ready || reducedMotion !== false) return;
    let frame = 0;
    const start = performance.now() - progressRef.current * duration;
    const tick = (now: number): void => {
      const next = Math.min(1, (now - start) / duration);
      progressRef.current = next;
      setProgress(next);
      if (next < 1) frame = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); };
  }, [playing, ready, reducedMotion, duration]);

  return { progress, playing: playing && ready && reducedMotion === false, pending, requestPlay, pause, resume, seek };
};

export { useMotionTimeline };
