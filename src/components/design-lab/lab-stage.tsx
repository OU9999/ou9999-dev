"use client";

import { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useReducedMotion } from "motion/react";
import { labConcepts } from "@/components/design-lab/lab-data";
import { useLabIsolation } from "@/components/design-lab/lab-isolation";
import { LabRenderer } from "@/components/design-lab/lab-renderer";
import { cn } from "@/utils/tailwind-util";

interface LabStageProps { slug: string; }

const LabStageView = ({ slug }: LabStageProps) => {
  const params = useSearchParams();
  const [reading, setReading] = useState(params.get("view") === "reading");
  const [motionEnabled, setMotionEnabled] = useState(params.get("motion") !== "off");
  const [replayKey, setReplayKey] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const concept = labConcepts.find((item) => item.slug === slug)!;
  const embedded = params.get("embed") === "1";
  const handleRead = (): void => { setReading(true); scrollRef.current?.scrollTo({ top: 0 }); };
  const handleHome = (): void => { setReading(false); scrollRef.current?.scrollTo({ top: 0 }); };
  const handleReplay = (): void => { setReplayKey((value) => value + 1); scrollRef.current?.scrollTo({ top: 0 }); };
  const handleToggleMotion = (): void => { setMotionEnabled((value) => !value); };

  useLabIsolation(rootRef);

  return (
    <div ref={rootRef} data-design-lab="stage" className="fixed inset-0 z-[100] flex flex-col bg-google-ink font-sans text-google-paper [body:has(&)>header]:invisible [body:has(&)>footer]:invisible">
      {!embedded && <header className="relative z-20 flex shrink-0 flex-wrap items-center justify-between gap-x-5 border-b border-white/20 bg-[#111111] px-4 py-2 font-mono text-[10px] sm:px-7">
        <div className="flex items-center gap-4"><Link href="/test/design-lab" className="flex min-h-11 min-w-11 items-center text-google-muted hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-white">← 모든 시안</Link><span>{concept.id} / {concept.title}</span></div>
        <div className="flex flex-wrap items-center gap-1 sm:gap-3">
          <button type="button" onClick={handleHome} aria-pressed={!reading} className={cn("min-h-11 min-w-11 px-3 underline-offset-4 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white", !reading ? "text-white underline" : "text-google-muted")}>홈</button>
          <button type="button" onClick={handleRead} aria-pressed={reading} className={cn("min-h-11 min-w-11 px-3 underline-offset-4 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white", reading ? "text-white underline" : "text-google-muted")}>읽기</button>
          <span className="mx-1 h-4 w-px bg-white/20" aria-hidden="true" />
          <button type="button" onClick={handleToggleMotion} aria-pressed={motionEnabled && !reducedMotion} className="min-h-11 min-w-11 px-3 text-google-muted hover:text-white focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white">{reducedMotion ? "시스템: 모션 줄임" : motionEnabled ? "모션 켬" : "모션 끔"}</button>
          <button type="button" onClick={handleReplay} className="min-h-11 min-w-11 px-3 text-google-muted hover:text-white focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white">↻ 다시 보기</button>
        </div>
      </header>}
      <div ref={scrollRef} data-lab-scroll data-lab-concept={slug} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <LabRenderer slug={slug} reading={reading} motionEnabled={motionEnabled} replayKey={replayKey} onRead={handleRead} onHome={handleHome} />
      </div>
    </div>
  );
};

const LabStage = ({ slug }: LabStageProps) => <Suspense fallback={<div className="fixed inset-0 z-[100] bg-google-ink" />}><LabStageView slug={slug} /></Suspense>;

export { LabStage };
