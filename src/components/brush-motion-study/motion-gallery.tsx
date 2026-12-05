"use client";

import { useEffect, useRef, useState, type ChangeEvent, type MouseEvent } from "react";
import Link from "next/link";
import { useLabIsolation } from "@/components/design-lab/lab-isolation";
import { useBrushAssetStatus, useBrushReducedMotion } from "@/components/brush-refinement/gestures/brush-runtime";
import { BrushMotionPaint } from "@/components/brush-motion-study/brush-motion-paint";
import { getMotionPreviewPath, motionStudies, motionViews } from "@/components/brush-motion-study/motion-data";
import { useMotionTimeline } from "@/components/brush-motion-study/use-motion-timeline";
import type { BrushMotionMode, MotionStudyView } from "@/components/brush-motion-study/motion-types";
import type { MotionProgressMessage } from "@/components/brush-motion-study/motion-study-protocol";
import { cn } from "@/utils/tailwind-util";

const controlClassName = "min-h-11 min-w-11 px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-white disabled:text-google-muted";

const MotionGallery = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLIFrameElement>(null);
  const previewSectionRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<BrushMotionMode>("raked-bristles");
  const [view, setView] = useState<MotionStudyView>("home");
  const [target, setTarget] = useState<BrushMotionMode | "all">("all");
  const [readySample, setReadySample] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const reducedMotion = useBrushReducedMotion();
  const assetStatus = useBrushAssetStatus("/imgs/header/home-brush-hard-chalk-steel-v1.png", "/imgs/about/about-brush-left.png");
  const sample = mode + "-" + view;
  const ready = assetStatus !== "loading" && readySample === sample;
  const timeline = useMotionTimeline({ ready, reducedMotion });
  const selected = motionStudies.find((study) => study.id === mode)!;
  const selectedProgress = target === "all" || target === mode ? timeline.progress : 1;
  const previewUrl = getMotionPreviewPath(mode, view);

  const handleReplayAll = (): void => { setTarget("all"); timeline.requestPlay(); };
  const handlePause = (): void => { if (timeline.playing || timeline.pending) timeline.pause(); else timeline.resume(); };
  const handleComplete = (): void => { setTarget("all"); timeline.seek(1); };
  const handlePhase = (event: ChangeEvent<HTMLInputElement>): void => { setTarget("all"); timeline.seek(Number(event.currentTarget.value) / 1000); };
  const handleIndividualPlay = (event: MouseEvent<HTMLButtonElement>): void => {
    const next = event.currentTarget.dataset.mode as BrushMotionMode;
    setMode(next);
    setTarget(next);
    timeline.requestPlay();
  };
  const handleInspect = (event: MouseEvent<HTMLButtonElement>): void => {
    setMode(event.currentTarget.dataset.mode as BrushMotionMode);
    setTarget("all");
    timeline.pause();
    previewSectionRef.current?.scrollIntoView({ block: "start" });
  };
  const handleView = (event: MouseEvent<HTMLButtonElement>): void => { setView(event.currentTarget.dataset.view as MotionStudyView); timeline.pause(); };
  const handleMobile = (): void => { setMobile((value) => !value); };
  const handlePreviewLoad = (): void => { previewRef.current?.contentWindow?.postMessage({ type: "ou-brush-motion-request-ready" }, window.location.origin); };

  useLabIsolation(rootRef);

  /** Accept readiness and actual Home/About navigation only from this study's same-origin preview iframe. */
  useEffect(() => {
    const handleMessage = (event: MessageEvent): void => {
      if (event.origin !== window.location.origin || event.source !== previewRef.current?.contentWindow) return;
      if (event.data?.type === "ou-brush-motion-ready" && event.data.sample === sample) setReadySample(sample);
      if (event.data?.type === "ou-brush-motion-navigation" && motionViews.some((item) => item.id === event.data.view)) setView(event.data.view as MotionStudyView);
    };
    window.addEventListener("message", handleMessage);
    return () => { window.removeEventListener("message", handleMessage); };
  }, [sample]);

  /** Share the exact numeric snapshot with the ready native preview; masks add their own material behavior rather than independent clocks. */
  useEffect(() => {
    if (readySample !== sample) return;
    previewRef.current?.contentWindow?.postMessage({ type: "ou-brush-motion-progress", mode, view, progress: selectedProgress } satisfies MotionProgressMessage, window.location.origin);
  }, [mode, view, sample, readySample, selectedProgress]);

  return <div ref={rootRef} data-brush-motion-gallery data-motion-phase={timeline.progress.toFixed(4)} data-motion-target={target} data-motion-playing={timeline.playing ? "true" : "false"} data-motion-ready={ready ? "true" : "false"} className="fixed inset-0 z-[100] flex flex-col bg-google-ink font-sans text-google-paper [body:has(&)>header]:invisible [body:has(&)>footer]:invisible">
    <header className="z-20 shrink-0 border-b border-white/15 bg-google-ink px-4 py-3 md:px-6"><div className="flex flex-wrap items-center justify-between gap-x-5"><h1 className="text-base">같은 붓, 다른 접촉</h1><Link href="/" className={cn(controlClassName, "flex items-center text-xs text-google-muted")}>실제 현재 블로그 ↗</Link></div><div className="flex flex-wrap items-center gap-1"><button type="button" onClick={handleReplayAll} disabled={reducedMotion !== false} className={controlClassName}>전체 다시 재생</button><button type="button" onClick={handlePause} disabled={reducedMotion !== false} className={controlClassName}>{timeline.playing || timeline.pending ? "멈춤" : "이어서 재생"}</button><button type="button" onClick={handleComplete} className={controlClassName}>완성 상태</button><span aria-live="polite" className="px-3 text-xs text-google-muted">{reducedMotion === true ? "모션 감소 · 수동 단계 비교 가능" : !ready ? "실제 페이지와 원본 붓 준비 중" : target === "all" ? "모든 안 동시 비교" : selected.name + "만 재생"}</span></div><label className="flex min-h-11 items-center gap-4 text-sm"><span className="w-20 shrink-0 tabular-nums">단계 {Math.round(timeline.progress * 100)}%</span><input type="range" min="0" max="1000" step="1" value={Math.round(timeline.progress * 1000)} onChange={handlePhase} aria-label="모든 붓질의 같은 진행 단계" className="h-11 min-w-0 flex-1 accent-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-white" /><span className="hidden text-xs text-google-muted md:block">움직이다 멈추거나, 직접 밀어 중간 결을 비교하세요.</span></label></header>
    <main data-motion-gallery-scroll className="min-h-0 flex-1 overflow-y-auto overscroll-contain"><section aria-label="원본 획의 일곱 전개 방식" className="mx-auto max-w-[1440px] px-5 py-6 md:px-8"><p className="mb-5 max-w-3xl text-sm leading-7 text-google-muted">현재 전진면과 여섯 가지 접촉 방식입니다. 완성된 획은 모두 같은 원본 PNG입니다. 슬라이더를 움직이면 같은 시점에 닿고 남는 붓결의 차이를 볼 수 있습니다.</p><div className="grid gap-x-8 gap-y-4 md:grid-cols-2 xl:grid-cols-4">{motionStudies.map((study, index) => <article key={study.id} data-motion-panel={study.id} data-motion-phase={(target === "all" || target === study.id ? timeline.progress : 1).toFixed(4)} className={cn("min-w-0 border-b border-white/15 pb-4", mode === study.id && "border-white/50")}><div className="flex items-baseline gap-3 pt-3"><span className="text-xs tabular-nums text-google-muted">{String(index).padStart(2, "0")}</span><h2 className="text-lg">{study.name}</h2>{study.id === "front" && <span className="text-xs text-google-muted">기준</span>}</div><div className={cn("py-5", assetStatus === "loading" && "opacity-0")}><BrushMotionPaint mode={study.id} progress={target === "all" || target === study.id ? timeline.progress : 1} className="aspect-[4/1] w-full" /></div><p className="min-h-12 text-sm leading-6 text-google-muted">{study.description}</p><p className="min-h-10 text-xs leading-5 text-google-muted">{study.review ? "팀 메모: " + study.review : "동작을 비교하기 위한 기준"}</p><div className="flex flex-wrap gap-1"><button type="button" data-mode={study.id} onClick={handleIndividualPlay} disabled={reducedMotion !== false} aria-label={study.name + "만 재생"} className={cn(controlClassName, "px-0 pr-4 text-sm")}>이 안만 재생</button><button type="button" data-mode={study.id} onClick={handleInspect} aria-pressed={mode === study.id} className={cn(controlClassName, "px-0 text-sm underline underline-offset-4")}>실제 블로그에서 보기</button></div></article>)}</div></section>
      <section ref={previewSectionRef} aria-label="현재 블로그에서 보는 선택한 붓질" className="scroll-mt-0 border-t border-white/20"><div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 md:px-8"><div><h2 className="text-lg">{selected.name} · 실제 블로그</h2><p className="mt-1 text-xs leading-6 text-google-muted">원래 로고·서체·프레임·글 배치에서 같은 단계를 확인합니다.</p></div><div className="flex flex-wrap items-center gap-1">{motionViews.map((item) => <button key={item.id} type="button" data-view={item.id} onClick={handleView} aria-pressed={view === item.id} className={cn(controlClassName, view === item.id ? "underline underline-offset-8" : "text-google-muted")}>{item.name}</button>)}<button type="button" onClick={handleMobile} aria-pressed={mobile} className={cn(controlClassName, "text-xs text-google-muted")}>{mobile ? "최대 390px" : "현재 화면 폭"}</button><Link href={previewUrl} target="_blank" className={cn(controlClassName, "flex items-center text-xs underline underline-offset-4")}>개별 화면 ↗</Link></div></div><div className="flex justify-center bg-google-ink"><iframe ref={previewRef} key={sample} src={previewUrl + "?embed=1"} onLoad={handlePreviewLoad} title={selected.name + " " + view + " 실제 블로그"} className={cn("h-[844px] w-full border-0 md:h-[960px]", mobile && "max-w-[390px]")} /></div></section>
    </main>
  </div>;
};

export { MotionGallery };
