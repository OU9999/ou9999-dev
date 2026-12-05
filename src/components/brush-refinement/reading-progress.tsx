"use client";

import { useEffect, useId, useState } from "react";
import { useBrushPreview } from "@/components/brush-refinement/brush-preview-context";
import type { BrushGestureVariant } from "@/components/brush-refinement/gestures/brush-gesture-types";
import { cn } from "@/utils/tailwind-util";

interface ReadingProgressProps { variant: BrushGestureVariant; }

const ReadingProgress = ({ variant }: ReadingProgressProps) => {
  const { scrollRef } = useBrushPreview();
  const [progress, setProgress] = useState(0);
  const maskId = useId();

  /** Track the real article inside its preview scroll viewport; paint stays in the outer margin and never covers paragraphs. */
  useEffect(() => {
    const viewport = scrollRef.current;
    if (!viewport) return;
    let article: HTMLElement | null = null;
    const update = (): void => {
      if (!article) return;
      const start = article.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop;
      const distance = Math.max(1, article.scrollHeight - viewport.clientHeight);
      setProgress(Math.max(0, Math.min(1, (viewport.scrollTop - start) / distance)));
    };
    const observer = new ResizeObserver(update);
    const attachArticle = (): void => {
      const next = viewport.querySelector("article");
      if (next === article) return;
      if (article) observer.unobserve(article);
      article = next;
      if (article) observer.observe(article);
      update();
    };
    const streamObserver = new MutationObserver(attachArticle);
    streamObserver.observe(viewport, { childList: true, subtree: true });
    viewport.addEventListener("scroll", update, { passive: true });
    attachArticle();
    return () => { viewport.removeEventListener("scroll", update); observer.disconnect(); streamObserver.disconnect(); };
  }, [scrollRef]);

  return <div role="progressbar" aria-label="글 읽기 위치" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} data-reading-brush={variant} className={cn("pointer-events-none fixed right-4 top-1/2 z-30 flex h-28 w-1 -translate-y-1/2 items-center justify-center transition-opacity motion-reduce:transition-none", progress > 0.005 ? "opacity-60" : "opacity-0")}><svg aria-hidden="true" viewBox="0 0 1047 39" className="h-1 w-28 shrink-0 rotate-90 overflow-visible grayscale" preserveAspectRatio="none"><defs><mask id={maskId} x="0" y="0" width="1047" height="39" maskUnits="userSpaceOnUse"><path d="M0 19.5H1047" fill="none" stroke="white" strokeWidth="39" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - progress} /></mask></defs><image href="/imgs/about/about-brush-underline-v1.webp" width="1047" height="39" preserveAspectRatio="none" mask={"url(#" + maskId + ")"} /></svg></div>;
};

export { ReadingProgress };
