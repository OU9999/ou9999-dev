"use client";

import { Suspense, useRef, type MouseEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useLabIsolation } from "@/components/design-lab/lab-isolation";
import { BrushPreviewContext } from "@/components/brush-refinement/brush-preview-context";
import { brushSamples, getBrushPreviewPath, type BrushStudyVariant, type BrushStudyView } from "@/components/brush-refinement/brush-study-data";
import { cn } from "@/utils/tailwind-util";

interface BrushPreviewProps { children: ReactNode; variant: string; view: string; }

const BrushPreviewView = ({ children, variant, view }: BrushPreviewProps) => {
  const params = useSearchParams();
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const motionEnabled = params.get("motion") !== "off";
  const replayKey = Number(params.get("replay") ?? "0");
  const value = { motionEnabled, replayKey, scrollRef };
  const handleNavigation = (event: MouseEvent<HTMLDivElement>): void => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
    const anchor = event.target instanceof Element ? event.target.closest("a") : null;
    if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
    const url = new URL(anchor.href);
    if (url.origin !== window.location.origin) return;
    const knownViews: Record<string, BrushStudyView> = { "/": "home", "/about": "about", "/p/courage": "reading" };
    const sample = brushSamples.find((item) => url.pathname === "/test/brush-refinement/preview/" + item.id);
    const nextView = knownViews[url.pathname] ?? sample?.view;
    if (!nextView) return;
    event.preventDefault();
    if (window.parent !== window) {
      window.parent.postMessage({ type: "ou-brush-study-navigation", view: nextView }, window.location.origin);
      return;
    }
    window.location.assign(getBrushPreviewPath(variant as BrushStudyVariant, nextView) + window.location.search);
  };

  useLabIsolation(rootRef, "div[aria-hidden='true'].pointer-events-none.fixed.inset-0.z-0");

  return <BrushPreviewContext value={value}><div ref={rootRef} onClickCapture={handleNavigation} data-brush-preview={variant} data-brush-view={view} data-brush-motion={motionEnabled ? "on" : "off"} className={cn("fixed inset-0 z-[100] bg-transparent font-sans text-google-paper [body:has(&)>header]:invisible [body:has(&)>footer]:invisible", !motionEnabled && "[&_[style*='clip-path']]:![clip-path:inset(0%)] [&_[style*='transform']]:!transform-none [&_[style*='opacity']]:!opacity-100")}><div ref={scrollRef} data-brush-preview-scroll className="h-full w-full overflow-y-auto overscroll-contain">{children}</div></div></BrushPreviewContext>;
};

const BrushPreview = (props: BrushPreviewProps) => <Suspense fallback={<div className="fixed inset-0 z-[100] bg-google-ink" />}><BrushPreviewView {...props} /></Suspense>;

export { BrushPreview };
