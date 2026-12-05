"use client";

import { Suspense, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useVisualReducedMotion } from "@/components/visual-lab/shared/visual-motion";
import { visualFontVariables } from "@/components/visual-lab/visual-fonts";
import { useLabIsolation } from "@/components/design-lab/lab-isolation";
import { visualSystems } from "@/components/visual-lab/shared/visual-registry";
import { VisualBoard } from "@/components/visual-lab/shared/visual-board";
import type { VisualMode } from "@/components/visual-lab/shared/visual-types";
import { cn } from "@/utils/tailwind-util";

interface VisualStageProps { slug: string; }

const VisualStageView = ({ slug }: VisualStageProps) => {
  const params = useSearchParams();
  const requestedMode = params.get("view");
  const initialMode: VisualMode = requestedMode === "home" || requestedMode === "reading" ? requestedMode : "specimen";
  const [mode, setMode] = useState<VisualMode>(initialMode);
  const [motionEnabled, setMotionEnabled] = useState(params.get("motion") !== "off");
  const [replayKey, setReplayKey] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useVisualReducedMotion();
  const embedded = params.get("embed") === "1";
  const system = visualSystems.find((item) => item.slug === slug)!;
  const handleMode = (event: MouseEvent<HTMLButtonElement>): void => { setMode(event.currentTarget.dataset.mode as VisualMode); scrollRef.current?.scrollTo({ top: 0 }); };
  const handleHome = (): void => { setMode("home"); scrollRef.current?.scrollTo({ top: 0 }); };
  const handleRead = (): void => { setMode("reading"); scrollRef.current?.scrollTo({ top: 0 }); };
  const handleMotion = (): void => { setMotionEnabled((value) => !value); };
  const handleReplay = (): void => { setReplayKey((value) => value + 1); scrollRef.current?.scrollTo({ top: 0 }); };

  useLabIsolation(rootRef);

  return (
    <div ref={rootRef} data-visual-lab="stage" className={cn("fixed inset-0 z-[100] flex flex-col bg-[#D9DDE0] font-[family-name:Arial,sans-serif] text-[#151719] [body:has(&)>header]:invisible [body:has(&)>footer]:invisible", visualFontVariables)}>
      {!embedded && <header className="relative z-20 flex shrink-0 flex-wrap items-center justify-between gap-x-6 border-b border-[#A9AFB5] bg-[#E5E8EA] px-4 py-2 text-xs sm:px-6">
        <div className="flex items-center gap-5"><Link href="/test/visual-lab" className="flex min-h-11 min-w-11 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-current">← 네 가지 재료</Link><span className="font-semibold">{system.name}</span></div>
        <div className="flex flex-wrap items-center gap-1"><button type="button" data-mode="specimen" onClick={handleMode} aria-pressed={mode === "specimen"} className={cn("min-h-11 min-w-11 px-3 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-current", mode === "specimen" && "bg-[#CFD5D9] font-semibold")}>시각 표본</button><button type="button" data-mode="home" onClick={handleMode} aria-pressed={mode === "home"} className={cn("min-h-11 min-w-11 px-3 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-current", mode === "home" && "bg-[#CFD5D9] font-semibold")}>홈</button><button type="button" data-mode="reading" onClick={handleMode} aria-pressed={mode === "reading"} className={cn("min-h-11 min-w-11 px-3 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-current", mode === "reading" && "bg-[#CFD5D9] font-semibold")}>읽기</button><button type="button" onClick={handleMotion} aria-pressed={motionEnabled && !reducedMotion} className="min-h-11 min-w-11 px-3 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-current">{reducedMotion ? "시스템 모션 줄임" : motionEnabled ? "모션 켬" : "모션 끔"}</button><button type="button" onClick={handleReplay} className="min-h-11 min-w-11 px-3 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-current">↻ 재료 다시 보기</button></div>
      </header>}
      <div ref={scrollRef} data-visual-scroll className="min-h-0 flex-1 overflow-y-auto overscroll-contain"><VisualBoard system={system} mode={mode} motionEnabled={motionEnabled} replayKey={replayKey} onRead={handleRead} onHome={handleHome} /></div>
    </div>
  );
};

const VisualStage = ({ slug }: VisualStageProps) => <Suspense fallback={<div className="fixed inset-0 z-[100] bg-[#D9DDE0]" />}><VisualStageView slug={slug} /></Suspense>;

export { VisualStage };
