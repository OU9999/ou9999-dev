"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { useLabIsolation } from "@/components/design-lab/lab-isolation";
import { brushVariants, brushViews, getBrushPreviewPath, type BrushStudyVariant, type BrushStudyView } from "@/components/brush-refinement/brush-study-data";
import { cn } from "@/utils/tailwind-util";
import { useBrushReducedMotion } from "@/components/brush-refinement/gestures/brush-runtime";

const controlClassName = "min-h-11 min-w-11 px-3 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-google-paper";

const BrushComparison = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<BrushStudyVariant>("pressure");
  const [view, setView] = useState<BrushStudyView>("home");
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [replayKey, setReplayKey] = useState(0);
  const [paired, setPaired] = useState(false);
  const [mobile, setMobile] = useState(false);
  const reducedMotion = useBrushReducedMotion();
  const handleVariant = (event: MouseEvent<HTMLButtonElement>): void => { setVariant(event.currentTarget.dataset.variant as BrushStudyVariant); };
  const handleView = (event: MouseEvent<HTMLButtonElement>): void => { setView(event.currentTarget.dataset.view as BrushStudyView); };
  const handleMotion = (): void => { setMotionEnabled((value) => !value); };
  const handleReplay = (): void => { setReplayKey((value) => value + 1); };
  const handlePair = (): void => { setPaired((value) => !value); };
  const handleMobile = (): void => { setMobile((value) => !value); };
  const suffix = "?motion=" + (motionEnabled ? "on" : "off") + "&replay=" + replayKey;
  const currentUrl = getBrushPreviewPath("current", view) + suffix;
  const selectedUrl = getBrushPreviewPath(variant, view) + suffix;
  const selected = brushVariants.find((item) => item.id === variant)!;

  useLabIsolation(rootRef);

  /** Keep actual in-frame Home/About/courage navigation in the same before/after study and preserve the current motion settings. */
  useEffect(() => {
    const handleNavigation = (event: MessageEvent): void => {
      if (event.origin !== window.location.origin || event.data?.type !== "ou-brush-study-navigation") return;
      if (!brushViews.some((item) => item.id === event.data.view)) return;
      const frames = Array.from(rootRef.current?.querySelectorAll("iframe") ?? []);
      if (!frames.some((frame) => frame.contentWindow === event.source)) return;
      setView(event.data.view as BrushStudyView);
      setReplayKey((value) => value + 1);
    };
    window.addEventListener("message", handleNavigation);
    return () => { window.removeEventListener("message", handleNavigation); };
  }, []);

  return <div ref={rootRef} data-brush-comparison className="fixed inset-0 z-[100] flex flex-col bg-google-ink font-sans text-google-paper [body:has(&)>header]:invisible [body:has(&)>footer]:invisible">
    <header className="relative z-20 shrink-0 border-b border-white/15 bg-google-ink px-4 py-2 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6"><span className="py-2 text-sm">기존 OU 붓질의 강화</span><Link href="/" className="flex min-h-11 items-center text-xs text-google-muted underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white">실제 현재 블로그 ↗</Link></div>
      <div className="flex flex-wrap items-center justify-between gap-x-5"><div className="flex flex-wrap gap-1">{brushViews.map((item) => <button key={item.id} type="button" data-view={item.id} onClick={handleView} aria-pressed={view === item.id} className={cn(controlClassName, view === item.id ? "text-white underline underline-offset-8" : "text-google-muted")}>{item.name}</button>)}<span aria-hidden="true" className="mx-2 my-3 w-px bg-white/20" />{brushVariants.map((item) => <button key={item.id} type="button" data-variant={item.id} onClick={handleVariant} aria-pressed={variant === item.id} className={cn(controlClassName, variant === item.id ? "text-white underline underline-offset-8" : "text-google-muted")}>{item.name}</button>)}</div><div className="flex flex-wrap gap-1"><button type="button" onClick={handlePair} aria-pressed={paired} className={cn(controlClassName, "hidden lg:inline-flex lg:items-center", paired ? "text-white" : "text-google-muted")}>{paired ? "한 화면 보기" : "원본과 나란히"}</button><button type="button" onClick={handleMobile} aria-pressed={mobile} className={cn(controlClassName, mobile ? "text-white" : "text-google-muted")}>{mobile ? "최대 390px" : "현재 화면 폭"}</button><button type="button" onClick={handleMotion} aria-pressed={motionEnabled && reducedMotion !== true} disabled={reducedMotion === true} className={cn(controlClassName, "text-google-muted")}>{reducedMotion === true ? "모션 감소" : motionEnabled ? "모션 켬" : "완성 상태"}</button><button type="button" onClick={handleReplay} className={controlClassName}>{reducedMotion === true ? "↻ 완성 상태 보기" : "↻ 붓질 다시 보기"}</button></div></div>
    </header>
    <main className={cn("grid min-h-0 flex-1 gap-px bg-white/10", paired && "lg:grid-cols-2")}>
      {paired && <section className="hidden min-h-0 flex-col bg-google-ink lg:flex"><div className="flex min-h-11 shrink-0 items-center justify-between px-4 text-[11px] text-google-muted"><span>현재 원본</span><Link href={currentUrl} target="_blank" className="flex min-h-11 min-w-11 items-center underline underline-offset-4">새 창 ↗</Link></div><div className="flex min-h-0 flex-1 justify-center"><iframe key={currentUrl} src={currentUrl} title="현재 실제 블로그" className={cn("h-full w-full border-0 bg-google-ink", mobile && "max-w-[390px]")} /></div></section>}
      <section className="flex min-h-0 flex-col bg-google-ink"><div className="flex min-h-11 shrink-0 items-center justify-between gap-5 px-4 text-[11px] text-google-muted"><span>{selected.name} · {selected.description}</span><Link href={selectedUrl} target="_blank" className="flex min-h-11 min-w-11 shrink-0 items-center underline underline-offset-4">새 창 ↗</Link></div><div className="flex min-h-0 flex-1 justify-center"><iframe key={selectedUrl} src={selectedUrl} title={selected.name + " 실제 블로그"} className={cn("h-full w-full border-0 bg-google-ink", mobile && "max-w-[390px]")} /></div></section>
    </main>
  </div>;
};

export { BrushComparison };
