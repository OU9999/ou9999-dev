"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { courageExcerpt, labPosts } from "@/components/design-lab/lab-data";
import { ReadingExcerpt } from "@/components/design-lab/lab-primitives";
import type { ConceptProps } from "@/components/design-lab/lab-types";
import { cn } from "@/utils/tailwind-util";

interface SpaceStrokeProps {
  side: "left" | "right";
  expanded: boolean;
  motionEnabled: boolean;
  replayKey: number;
  className?: string;
}

const SpaceStroke = ({ side, expanded, motionEnabled, replayKey, className }: SpaceStrokeProps) => (
  <motion.svg key={replayKey + ":" + String(motionEnabled)} viewBox="0 0 180 560" fill="none" aria-hidden="true" className={cn("pointer-events-none h-full w-full text-google-paper motion-reduce:!transform-none motion-reduce:![clip-path:inset(0%)]", className)} initial={motionEnabled ? { clipPath: "inset(0 0 100% 0)" } : false} animate={{ clipPath: "inset(0 0 0 0)", x: expanded ? (side === "left" ? -14 : 14) : 0 }} transition={{ duration: motionEnabled ? 1.15 : 0, ease: [0.22, 1, 0.36, 1] }}>
    {side === "left" ? <>
      <path d="M129 14L103 45L90 79L81 118L76 151L68 202L66 246L62 280L67 327L77 379L90 421L107 464L123 501L132 537L116 520L101 496L85 466L71 432L56 389L46 341L43 301L40 258L45 208L51 157L61 115L72 80L88 48L106 25L123 13Z" fill="currentColor" opacity="0.85" />
      <path d="M138 16L115 57L99 103L88 153L81 209L80 256L82 311L91 370L108 424L124 473L139 517M114 24L92 66L74 124L62 183L56 240L59 303L68 361L87 423L111 484L126 519" stroke="currentColor" strokeWidth="2.6" opacity="0.55" />
      <path d="M81 71L71 109M64 139L54 186M51 224L49 251M49 281L51 320M60 363L67 389M86 443L100 479M113 498L121 514" stroke="#070707" strokeWidth="2.8" />
      <path d="M125 40L116 61M88 166L84 193M84 326L89 350M121 469L126 487" stroke="#070707" strokeWidth="1.7" />
    </> : <>
      <path d="M50 17L70 34L88 62L104 99L117 143L125 190L130 235L132 279L130 325L124 370L113 415L96 456L78 490L57 520L43 534L50 515L61 487L73 452L84 410L94 361L99 312L100 266L95 219L89 174L79 129L68 90L58 57L48 34L43 18Z" fill="currentColor" opacity="0.75" />
      <path d="M39 27L54 69L70 128L81 191L89 258L86 326L78 388L62 450L43 501M60 20L86 74L109 139L122 215L125 282L119 356L104 419L81 472L60 509" stroke="currentColor" strokeWidth="2.1" opacity="0.45" />
      <path d="M79 65L89 88M108 146L113 174M122 229L125 258M124 297L121 326M114 369L105 404M94 438L82 463M72 487L62 506" stroke="#070707" strokeWidth="2.7" />
      <path d="M59 75L65 95M89 213L91 241M86 344L80 374M62 461L55 481" stroke="#070707" strokeWidth="1.4" />
    </>}
  </motion.svg>
);

const NegativeSpaceConcept = ({ reading, motionEnabled, replayKey, onRead, onHome }: ConceptProps) => {
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;
  const handleExpand = (): void => { setExpanded(!expanded); };

  return (
    <div className="min-h-full overflow-x-clip bg-[#070707] px-6 pb-12 text-google-paper sm:px-10 lg:px-16">
      <header className="mx-auto flex min-h-28 max-w-[1280px] items-center justify-between gap-6">
        <button type="button" onClick={onHome} aria-label="획 사이 홈" className="flex min-h-11 min-w-11 items-baseline gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper"><span className="font-brand text-[50px] leading-none tracking-[-0.09em]">ou</span><span className="hidden font-mono text-[9px] tracking-[0.22em] text-google-muted min-[400px]:inline">IN BETWEEN</span></button>
        <nav aria-label="획 사이 탐색" className="flex items-center gap-4 text-xs sm:gap-6"><button type="button" onClick={reading ? onHome : onRead} className="min-h-11 whitespace-nowrap underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">{reading ? "기록으로 ←" : "글 한 편 ↗"}</button><Link href="/about" className="flex min-h-11 min-w-11 items-center justify-center underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">OU</Link></nav>
      </header>

      {reading ? (
        <main className="mx-auto grid max-w-[1120px] grid-cols-[8px_minmax(0,1fr)_8px] gap-2 pb-20 pt-10 sm:grid-cols-[60px_minmax(0,1fr)_60px] sm:gap-8 lg:grid-cols-[120px_minmax(0,640px)_120px] lg:gap-16">
          <div className="h-64 pt-4 opacity-35 sm:h-[450px]"><SpaceStroke side="left" expanded={false} motionEnabled={animate} replayKey={replayKey} /></div>
          <article className="min-w-0">
            <p className="font-mono text-xs tracking-[0.16em] text-google-muted">01 / ESSAY / 2026.07.18</p>
            <h1 className="mt-8 break-keep text-[clamp(32px,4.5vw,58px)] font-normal leading-[1.4] tracking-[-0.045em]">겁쟁이의 용기</h1>
            <p className="mt-5 text-sm leading-7 text-google-muted">개발 뒤에 미뤄 둔 나를 돌아보기</p>
            <div className="mb-12 mt-10 h-px w-10 bg-google-paper/50" />
            <ReadingExcerpt />
            <p className="mt-20 font-brand text-3xl italic text-google-muted">A little space to understand.</p>
          </article>
          <div className="h-64 pt-4 opacity-35 sm:h-[450px]"><SpaceStroke side="right" expanded={false} motionEnabled={animate} replayKey={replayKey} /></div>
        </main>
      ) : (
        <main className="mx-auto max-w-[1280px]">
          <section aria-label="획 사이의 여백" className="relative border-y border-google-paper/15 pb-8 pt-6 md:pb-10 md:pt-10">
            <div className="mb-7 flex justify-between gap-5 font-mono text-[9px] tracking-[0.17em] text-google-muted"><span>OU / NOTES ON UNDERSTANDING</span><span>2023 — 2026</span></div>
            <div className={cn("grid items-center gap-2 md:gap-10", expanded ? "grid-cols-[8px_minmax(0,1fr)_8px] sm:grid-cols-[40px_minmax(0,1fr)_40px] md:grid-cols-[80px_minmax(0,1fr)_80px] lg:grid-cols-[100px_minmax(0,1fr)_100px]" : "grid-cols-[34px_minmax(0,1fr)_34px] sm:grid-cols-[80px_minmax(0,1fr)_80px] md:grid-cols-[160px_minmax(0,1fr)_160px] lg:grid-cols-[200px_minmax(0,1fr)_200px]")}>
              <div className="h-[360px] sm:h-[400px] md:h-[440px]"><SpaceStroke side="left" expanded={expanded} motionEnabled={animate} replayKey={replayKey} /></div>
              <div className="min-w-0 py-10 text-center">
                <p className="font-brand text-xl italic text-google-muted sm:text-2xl">Only clear later.</p>
                <h1 className="mt-7 break-keep text-[clamp(28px,4.8vw,62px)] font-light leading-[1.55] tracking-[-0.055em]">{expanded ? "겁쟁이의 용기" : <>생각과 생각<br />그 사이에.</>}</h1>
                <div id="space-reading-preview" hidden={!expanded} className="mx-auto mt-7 max-w-[580px] text-left"><p className="mb-5 font-mono text-xs leading-6 tracking-widest text-google-muted">2026.07.18 / 본문 발췌</p><p className="break-keep text-[17px] leading-[1.95] text-google-paper/90">{courageExcerpt[0]}</p><button type="button" onClick={onRead} className="mt-6 min-h-11 px-2 text-sm underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">이어서 읽기 ↗</button></div>{!expanded && <p className="mx-auto mt-7 max-w-[360px] break-keep text-[13px] leading-7 text-google-muted sm:text-sm">개발과 사람을 이해해 가는 기록.<br />아직 선명하지 않은 것들도 남깁니다.</p>}
                <button type="button" onClick={handleExpand} aria-expanded={expanded} aria-controls="space-reading-preview" className="mt-7 min-h-11 px-4 font-mono text-xs tracking-widest text-google-muted underline underline-offset-8 hover:text-google-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">{expanded ? "여백 접기" : "생각 한 편 펼치기 ↗"}</button>
              </div>
              <div className="h-[360px] sm:h-[400px] md:h-[440px]"><SpaceStroke side="right" expanded={expanded} motionEnabled={animate} replayKey={replayKey} /></div>
            </div>
            <div className="mt-1 flex justify-center"><span className="font-mono text-[9px] tracking-[0.2em] text-google-muted">LEAVE ROOM FOR A THOUGHT.</span></div>
          </section>

          <section className={cn("grid gap-8 py-12 md:grid-cols-[180px_minmax(0,1fr)] md:gap-16 md:py-16", expanded && "hidden")} aria-label="지금 읽을 글">
            <div className="font-mono text-xs leading-6 tracking-[0.13em] text-google-muted"><span>01 / 지금 읽을 글</span><br /><time>2026.07.18</time></div>
            <div className="grid gap-7 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
              <button type="button" onClick={onRead} className="group min-h-11 text-left focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-solid focus-visible:outline-google-paper"><h2 className="break-keep text-[clamp(28px,3vw,40px)] font-normal leading-[1.45] tracking-tight group-hover:underline group-hover:underline-offset-8">겁쟁이의 용기</h2><p className="mt-4 text-sm leading-7 text-google-muted">개발 뒤에 미뤄 둔 나를 돌아보기</p><span aria-hidden="true" className="mt-7 block font-brand text-3xl">↗</span></button>
              <div><p className="break-keep text-sm leading-8 text-google-muted">{courageExcerpt[2]}</p><p className="mt-5 font-mono text-[9px] tracking-widest text-google-muted">「겁쟁이의 용기」 본문 발췌</p></div>
            </div>
          </section>

          <section className="border-t border-google-paper/20 py-8" aria-label="다른 기록">
            <div className="grid gap-8 md:grid-cols-[180px_minmax(0,1fr)] md:gap-16"><h2 className="font-mono text-xs tracking-[0.13em] text-google-muted">02 — 07 / 다른 기록</h2><div className="space-y-1">{labPosts.slice(1).map((post, index) => <Link key={post.id} href={post.url} className="group grid min-h-[76px] grid-cols-[24px_minmax(0,1fr)] gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper sm:grid-cols-[28px_minmax(0,1fr)_90px]"><span className="pt-1 font-mono text-[9px] text-google-muted">0{index + 2}</span><span className="break-keep text-[15px] leading-7 text-google-muted group-hover:text-google-paper group-hover:underline group-hover:underline-offset-4">{post.title}</span><time className="col-start-2 font-mono text-xs leading-7 text-google-muted sm:col-start-auto sm:text-right">{post.date}</time></Link>)}</div></div>
          </section>
        </main>
      )}
      <footer className="mx-auto mt-6 flex max-w-[1280px] flex-wrap items-center justify-between gap-5 border-t border-google-paper/15 pt-6 font-mono text-[9px] tracking-[0.17em] text-google-muted"><span>OU / ONLY CLEAR LATER</span><span>다음 생각을 위한 여백.</span></footer>
    </div>
  );
};

export { NegativeSpaceConcept };
