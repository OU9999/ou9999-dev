"use client";

import { useRef, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useVisualReducedMotion } from "@/components/visual-lab/shared/visual-motion";
import { useLabIsolation } from "@/components/design-lab/lab-isolation";
import { visualFontVariables } from "@/components/visual-lab/visual-fonts";
import { visualSystems } from "@/components/visual-lab/shared/visual-registry";
import { VisualBoard } from "@/components/visual-lab/shared/visual-board";
import type { VisualMode, VisualSystem } from "@/components/visual-lab/shared/visual-types";
import { cn } from "@/utils/tailwind-util";

interface VisualStudyProps {
  system: VisualSystem;
  index: number;
  mode: VisualMode;
  motionEnabled: boolean;
  replayKey: number;
  grayscale: boolean;
  hideLarge: boolean;
}

const VisualStudy = ({ system, index, mode, motionEnabled, replayKey, grayscale, hideLarge }: VisualStudyProps) => {
  const router = useRouter();
  const motionQuery = "&motion=" + (motionEnabled ? "on" : "off");
  const handleRead = (): void => { router.push("/test/visual-lab/" + system.slug + "?view=reading" + motionQuery); };
  const handleHome = (): void => { router.push("/test/visual-lab/" + system.slug + "?view=home" + motionQuery); };

  return (
    <article className="min-w-0" data-visual-study={system.slug}>
      <header className="mb-4 flex items-end justify-between gap-5"><div><p className="text-[11px] font-semibold tracking-widest text-[#596169]">{"ABCD"[index]} / {system.english}</p><h2 className="mt-2 text-[24px] font-semibold tracking-tight">{system.name}</h2></div><Link href={"/test/visual-lab/" + system.slug + "?view=" + mode + motionQuery} className="flex min-h-11 min-w-11 items-center text-xs underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-current">넓게 보기 ↗</Link></header>
      <div data-visual-board-scroll className={cn("h-[880px] overflow-y-auto overscroll-contain border border-[#AAB1B6] shadow-[0_10px_30px_#202A3214]", grayscale && "grayscale", hideLarge && "[&_[data-landmark=material]]:invisible [&_[data-visual-mark]]:invisible [&_img]:invisible [&_image]:invisible [&_[data-visual-font-label]]:invisible")}>
        <VisualBoard system={system} mode={mode} motionEnabled={motionEnabled} replayKey={replayKey} onRead={handleRead} onHome={handleHome} />
      </div>
      <div className="mt-4 grid gap-2 text-xs leading-6 text-[#49525A]"><p>{system.description}</p><p><span className="mr-2 font-semibold text-[#20272D]">재료</span>{system.material}</p><p><span className="mr-2 font-semibold text-[#20272D]">글자</span>{system.fontLabel}</p></div>
    </article>
  );
};

const VisualGallery = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<VisualMode>("specimen");
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [replayKey, setReplayKey] = useState(0);
  const [grayscale, setGrayscale] = useState(false);
  const [hideLarge, setHideLarge] = useState(false);
  const reducedMotion = useVisualReducedMotion();
  const resetBoards = (): void => { rootRef.current?.querySelectorAll("[data-visual-board-scroll]").forEach((element) => { element.scrollTo({ top: 0 }); }); };
  const handleMode = (event: MouseEvent<HTMLButtonElement>): void => { setMode(event.currentTarget.dataset.mode as VisualMode); resetBoards(); };
  const handleMotion = (): void => { setMotionEnabled((value) => !value); };
  const handleReplay = (): void => { setReplayKey((value) => value + 1); resetBoards(); };
  const handleGrayscale = (): void => { setGrayscale((value) => !value); };
  const handleHideLarge = (): void => { setHideLarge((value) => !value); };

  useLabIsolation(rootRef);

  return (
    <div ref={rootRef} data-visual-lab="gallery" data-visual-gallery-scroll className={cn("fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-[#DCE1E4] px-5 pb-16 font-[family-name:Arial,sans-serif] text-[#182027] [body:has(&)>header]:invisible [body:has(&)>footer]:invisible sm:px-9 lg:px-12", visualFontVariables)}>
      <div className="mx-auto max-w-[1640px]">
        <header className="flex min-h-24 flex-wrap items-center justify-between gap-x-8 border-b border-[#AAB3BA] py-4"><Link href="/test/visual-lab" className="flex min-h-11 items-center gap-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-solid focus-visible:outline-current"><span className="flex h-8 w-8 items-center justify-center border border-current text-[11px]">OU</span>재료와 글자의 연구</Link><div className="flex gap-6"><Link href="/test/design-lab" className="flex min-h-11 items-center text-xs text-[#56616B] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-solid focus-visible:outline-current">1차 8안 보관 ↗</Link><Link href="/" className="flex min-h-11 items-center text-xs text-[#56616B] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-solid focus-visible:outline-current">현재 블로그 ↗</Link></div></header>
        <main>
          <section className="grid gap-8 pb-10 pt-10 md:grid-cols-[1fr_0.75fr] md:pb-12 md:pt-14"><div><p className="text-[11px] font-semibold tracking-[0.16em] text-[#63717C]">VISUAL SYSTEMS / ROUND 02</p><h1 className="mt-5 text-[clamp(32px,4vw,60px)] font-semibold leading-[1.22] tracking-[-0.055em]">같은 글, 같은 자리.<br />재료와 글자는 새롭게.</h1></div><div className="max-w-[520px] self-end text-[14px] leading-8 text-[#4D5A65]"><p>네 화면의 내용·구도·크기를 고정했습니다. 글자 모양, OU 표식, 표면과 안료, 버튼의 외곽, 손이 닿았을 때의 반응을 비교합니다.</p><p className="mt-3">무채색으로 보거나 큰 재료와 표식을 가려도 각각의 언어가 남는지 살펴보세요.</p></div></section>
          <section aria-label="동일 조건 비교 설정" className="sticky top-0 z-30 mb-8 flex flex-wrap items-center justify-between gap-x-5 border-y border-[#AAB3BA] bg-[#DCE1E4]/95 py-2 backdrop-blur-sm">
            <div className="flex flex-wrap items-center gap-1 text-xs"><button type="button" data-mode="specimen" onClick={handleMode} aria-pressed={mode === "specimen"} className={cn("min-h-11 min-w-11 px-4 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-current", mode === "specimen" && "bg-[#BFC9D0] font-semibold")}>시각 표본</button><button type="button" data-mode="home" onClick={handleMode} aria-pressed={mode === "home"} className={cn("min-h-11 min-w-11 px-4 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-current", mode === "home" && "bg-[#BFC9D0] font-semibold")}>같은 홈</button><button type="button" data-mode="reading" onClick={handleMode} aria-pressed={mode === "reading"} className={cn("min-h-11 min-w-11 px-4 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-current", mode === "reading" && "bg-[#BFC9D0] font-semibold")}>같은 읽기</button></div>
            <div className="flex flex-wrap items-center gap-1 text-xs"><button type="button" onClick={handleGrayscale} aria-pressed={grayscale} className={cn("min-h-11 min-w-11 px-3 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-current", grayscale && "bg-[#BFC9D0] font-semibold")}>무채색</button><button type="button" onClick={handleHideLarge} aria-pressed={hideLarge} className={cn("min-h-11 min-w-11 px-3 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-current", hideLarge && "bg-[#BFC9D0] font-semibold")}>큰 재료·표식 가리기</button><button type="button" onClick={handleMotion} aria-pressed={motionEnabled && !reducedMotion} className="min-h-11 min-w-11 px-3 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-current">{reducedMotion ? "시스템 모션 줄임" : motionEnabled ? "모션 켬" : "모션 끔"}</button><button type="button" onClick={handleReplay} className="min-h-11 min-w-11 px-3 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-current">↻ 재료 다시 보기</button></div>
          </section>
          <section aria-label="네 가지 시각 언어" className="grid gap-x-8 gap-y-12 pb-12 xl:grid-cols-2">{visualSystems.map((system, index) => <VisualStudy key={system.slug} system={system} index={index} mode={mode} motionEnabled={motionEnabled} replayKey={replayKey} grayscale={grayscale} hideLarge={hideLarge} />)}</section>
          <section className="grid gap-6 border-t border-[#AAB3BA] py-9 md:grid-cols-[1fr_2fr]"><h2 className="text-xl font-semibold tracking-tight">이번에 바꾸는 것.</h2><div className="space-y-4 text-sm leading-8 text-[#4D5A65]"><p>종이에 스미는 잉크, 깎인 백묵, 두 판이 맞는 인쇄, 은색 연필의 마찰. 서로 다른 재료가 글자와 작은 조작까지 같은 원리로 이어지는 네 가지 방향입니다.</p><p>앞선 8안은 배치 탐색으로 보존했습니다. 이번 비교의 판단은 같은 구도에서도 시각 언어가 달라지는지에 둡니다.</p><p>개별 화면에서 시각 표본·홈·읽기를 전환하고, 재료에 직접 닿아 반응을 볼 수 있습니다.</p></div></section>
        </main>
        <footer className="mt-5 flex flex-wrap justify-between gap-5 border-t border-[#AAB3BA] pt-6 text-[11px] text-[#63717C]"><span>OU / MATERIAL AND TYPE STUDIES</span><span>2026 — ROUND 02</span></footer>
      </div>
    </div>
  );
};

export { VisualGallery };
