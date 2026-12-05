"use client";

import { Suspense, useEffect, useRef, useState, type ChangeEvent, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLabIsolation } from "@/components/design-lab/lab-isolation";
import { useBrushAssetStatus, useBrushReducedMotion } from "@/components/brush-refinement/gestures/brush-runtime";
import { MotionProgressContext } from "@/components/brush-motion-study/motion-progress-context";
import { getMotionPreviewPath, motionPreviewSamples, motionStudies } from "@/components/brush-motion-study/motion-data";
import { useMotionTimeline } from "@/components/brush-motion-study/use-motion-timeline";
import type { BrushMotionMode, MotionStudyView } from "@/components/brush-motion-study/motion-types";
import type { MotionNavigationMessage, MotionReadyMessage } from "@/components/brush-motion-study/motion-study-protocol";

interface MotionNativePreviewProps {
  mode: BrushMotionMode;
  view: MotionStudyView;
  expectedPostCount: number;
  children: ReactNode;
}

const previewControlClassName = "inline-flex min-h-11 min-w-11 items-center justify-center px-3 text-xs text-google-paper focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white disabled:text-google-muted";

const MotionNativePreviewView = ({ mode, view, expectedPostCount, children }: MotionNativePreviewProps) => {
  const params = useSearchParams();
  const embedded = params.get("embed") === "1";
  const rootRef = useRef<HTMLDivElement>(null);
  const [contentReady, setContentReady] = useState(false);
  const [parentProgress, setParentProgress] = useState(0);
  const reducedMotion = useBrushReducedMotion();
  const assetStatus = useBrushAssetStatus("/imgs/header/home-brush-hard-chalk-steel-v1.png", "/imgs/about/about-brush-left.png");
  const ready = contentReady && assetStatus !== "loading";
  const timeline = useMotionTimeline({ ready: ready && !embedded, reducedMotion });
  const progress = embedded ? parentProgress : timeline.progress;
  const sample = mode + "-" + view;
  const study = motionStudies.find((item) => item.id === mode)!;

  const handlePause = (): void => { if (timeline.playing) timeline.pause(); else timeline.resume(); };
  const handleReplay = (): void => { timeline.requestPlay(); };
  const handleComplete = (): void => { timeline.seek(1); };
  const handlePhase = (event: ChangeEvent<HTMLInputElement>): void => { timeline.seek(Number(event.currentTarget.value) / 1000); };
  const handleNavigation = (event: MouseEvent<HTMLDivElement>): void => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
    const anchor = event.target instanceof Element ? event.target.closest("a") : null;
    if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
    const url = new URL(anchor.href);
    if (url.origin !== window.location.origin) return;
    const known: Record<string, MotionStudyView> = { "/": "home", "/about": "about" };
    const config = motionPreviewSamples.find((item) => url.pathname === getMotionPreviewPath(item.mode, item.view));
    const nextView = known[url.pathname] ?? config?.view;
    if (!nextView) return;
    event.preventDefault();
    if (embedded && window.parent !== window) {
      window.parent.postMessage({ type: "ou-brush-motion-navigation", view: nextView } satisfies MotionNavigationMessage, window.location.origin);
      return;
    }
    window.location.assign(getMotionPreviewPath(mode, nextView));
  };

  useLabIsolation(rootRef, "div[aria-hidden='true'].pointer-events-none.fixed.inset-0.z-0");

  /** Wait for streamed real content and fonts; the separate decoded brush assets drive readiness without depending on offscreen lazy card images. */
  useEffect(() => {
    let active = true;
    let fontsReady = false;
    const check = (): void => {
      const root = rootRef.current;
      const bodyReady = Boolean(root?.querySelector("h1")) && (view !== "home" || root?.querySelectorAll("article").length === expectedPostCount);
      if (active && fontsReady && document.fonts.status === "loaded" && bodyReady) setContentReady(true);
    };
    const observer = new MutationObserver(check);
    if (rootRef.current) observer.observe(rootRef.current, { childList: true, subtree: true });
    document.fonts.addEventListener("loadingdone", check);
    void document.fonts.ready.then(() => { fontsReady = true; check(); });
    return () => {
      active = false;
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", check);
    };
  }, [view, expectedPostCount]);

  /** Only the same-origin parent owning this iframe may set its static phase; the ready handshake also handles an iframe load racing the parent listener. */
  useEffect(() => {
    if (!embedded) return;
    const sendReady = (): void => {
      if (ready && window.parent !== window) window.parent.postMessage({ type: "ou-brush-motion-ready", sample } satisfies MotionReadyMessage, window.location.origin);
    };
    const handleMessage = (event: MessageEvent): void => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (event.data?.type === "ou-brush-motion-request-ready") { sendReady(); return; }
      if (event.data?.type !== "ou-brush-motion-progress" || event.data.mode !== mode || event.data.view !== view) return;
      const next = event.data.progress;
      if (typeof next !== "number" || !Number.isFinite(next) || next < 0 || next > 1) return;
      setParentProgress(next);
    };
    window.addEventListener("message", handleMessage);
    sendReady();
    return () => { window.removeEventListener("message", handleMessage); };
  }, [embedded, ready, mode, view, sample]);

  return <MotionProgressContext value={progress}><div ref={rootRef} data-motion-native-preview={sample} data-motion-phase={progress.toFixed(4)} data-motion-ready={ready ? "true" : "false"} data-motion-asset-status={assetStatus} onClickCapture={handleNavigation} className="fixed inset-0 z-[100] bg-transparent font-sans text-google-paper [body:has(&)>header]:invisible [body:has(&)>footer]:invisible [&_[style*='clip-path']]:![clip-path:inset(0%)] [&_[style*='transform']]:!transform-none [&_[style*='opacity']]:!opacity-100"><div data-motion-preview-scroll className="h-full w-full overflow-y-auto overscroll-contain">{children}</div>{!embedded && <aside aria-label="붓질 모션 검토" className="fixed inset-x-3 bottom-3 z-30 mx-auto max-w-xl border border-white/20 bg-google-ink/95 px-3 py-2"><div className="flex flex-wrap items-center justify-between gap-1"><Link href="/test/brush-motion" className={previewControlClassName}>← 전체 시도</Link><span className="text-xs text-google-muted">{study.name}</span><button type="button" onClick={handleReplay} disabled={!ready || reducedMotion !== false} className={previewControlClassName}>다시 재생</button><button type="button" onClick={handlePause} disabled={!ready || reducedMotion !== false} className={previewControlClassName}>{timeline.playing ? "멈춤" : "재생"}</button><button type="button" onClick={handleComplete} className={previewControlClassName}>완성</button></div><label className="flex min-h-11 items-center gap-3 text-xs"><span className="shrink-0">단계 {Math.round(progress * 100)}%</span><input type="range" min="0" max="1000" step="1" value={Math.round(progress * 1000)} onChange={handlePhase} aria-label="붓질 진행 단계" className="h-11 min-w-0 flex-1 accent-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-white" /></label>{reducedMotion === true && <p className="pb-1 text-xs text-google-muted">모션 감소 설정 · 슬라이더로 정지 장면 비교</p>}</aside>}</div></MotionProgressContext>;
};

const MotionNativePreview = (props: MotionNativePreviewProps) => <Suspense fallback={<div className="fixed inset-0 z-[100] bg-google-ink" />}><MotionNativePreviewView {...props} /></Suspense>;

export { MotionNativePreview };
