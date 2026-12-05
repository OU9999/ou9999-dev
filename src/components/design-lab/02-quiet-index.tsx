"use client";

import Link from "next/link";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { labPosts } from "@/components/design-lab/lab-data";
import { Brush, LabWordmark, PostImage, ReadingExcerpt } from "@/components/design-lab/lab-primitives";
import type { ConceptProps } from "@/components/design-lab/lab-types";
import { cn } from "@/utils/tailwind-util";

const QuietIndexConcept = ({ reading, motionEnabled, replayKey, onRead, onHome }: ConceptProps) => {
  const [selected, setSelected] = useState(0);
  const reducedMotion = useReducedMotion();
  const post = labPosts[selected];
  const handleSelect = (event: React.MouseEvent<HTMLButtonElement>): void => { setSelected(Number(event.currentTarget.dataset.index)); };

  return (
    <div className="min-h-full bg-[#090909] px-6 pb-10 text-google-paper sm:px-10 lg:px-14">
      <header className="grid min-h-28 grid-cols-[1fr_auto] items-center gap-8 border-b border-white/25 md:grid-cols-[180px_1fr_auto]">
        <button type="button" onClick={onHome} className="w-fit min-w-11 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white" aria-label="고요한 색인 홈"><LabWordmark className="text-[50px]" /></button>
        <span className="hidden font-mono text-xs tracking-widest text-google-muted md:block">AN INDEX OF THINGS LEARNED</span>
        <button type="button" onClick={reading ? onHome : onRead} className="min-h-11 min-w-11 text-xs underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">{reading ? "색인으로 돌아가기 ←" : "최근 글 읽기 ↗"}</button>
      </header>
      {reading ? (
        <main className="grid gap-12 pt-14 md:grid-cols-[180px_1fr] lg:gap-20">
          <aside className="flex items-start gap-5 md:block"><span className="font-brand text-7xl leading-none text-google-paper/35">01</span><div className="mt-2 font-mono text-xs leading-6 tracking-widest text-google-muted md:mt-12">회고<br />2026.07.18<br />OU의 기록</div><Brush vertical className="mt-9 hidden h-44 w-24 opacity-50 md:block" motionEnabled={motionEnabled} replayKey={replayKey} /></aside>
          <article className="max-w-[680px] pb-24"><h1 className="text-[clamp(36px,5vw,72px)] leading-[1.25] tracking-[-0.055em]">겁쟁이의 용기</h1><p className="mb-12 mt-5 text-sm text-google-muted">개발 뒤에 미뤄 둔 나를 돌아보기</p><div className="mb-12 h-px w-16 bg-white/50" /><ReadingExcerpt /></article>
        </main>
      ) : (
        <main className="pb-20">
          <section className="grid gap-7 pb-10 pt-14 md:grid-cols-[180px_1fr] md:gap-8"><p className="pt-1 font-mono text-xs uppercase tracking-[0.18em] text-google-muted">Index, 2023—26<br /><span className="mt-2 block">기술과 그 밖의 생각</span></p><div><h1 className="text-[clamp(36px,4.5vw,65px)] font-light leading-[1.3] tracking-[-0.045em]">조금씩 이해한 것들.</h1><p className="mt-5 max-w-[430px] text-sm leading-7 text-google-muted">풀었던 문제와 아직 풀지 못한 질문을<br className="hidden md:block" /> 같은 자리에 모았습니다.</p></div></section>
          <div className="grid border-t border-white/25 lg:grid-cols-[1.25fr_0.85fr] lg:gap-16">
            <section aria-label="기록 색인" className="min-w-0 pt-2">
              {labPosts.map((item, index) => (
                <div key={item.id}>
                <button type="button" data-index={index} onClick={handleSelect} aria-pressed={selected === index} className={cn("group relative grid min-h-[112px] w-full grid-cols-[30px_1fr] gap-x-4 border-b border-white/15 py-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white sm:grid-cols-[35px_1fr_66px]", selected === index ? "text-google-paper" : "text-google-muted hover:text-google-paper")}>
                  <span className="relative pt-1 font-mono text-xs">{selected === index && <motion.span key={String(motionEnabled && !reducedMotion)} layoutId={motionEnabled && !reducedMotion ? "quiet-index-ink" : undefined} transition={{ duration: motionEnabled && !reducedMotion ? 0.4 : 0 }} className="absolute -left-4 top-[1px] h-9 w-2 text-white/80"><svg viewBox="0 0 10 42" aria-hidden="true" className="h-full w-full"><path d="M2 1L7 0L8 8L7 9L9 31L7 39L6 35L5 42L3 27L4 25L1 7Z" fill="currentColor" /><path d="M4 3L6 30" stroke="#090909" strokeWidth=".6" /></svg></motion.span>}0{index + 1}</span>
                  <span className="min-w-0"><span className="block break-keep text-[17px] leading-[1.6] tracking-tight sm:text-lg">{item.title}</span><span className="mt-2 block font-mono text-xs tracking-wider opacity-75">{item.date}</span></span>
                  <span className="col-start-2 mt-2 font-mono text-xs sm:col-start-auto sm:mt-1 sm:text-right">{item.kind}<span aria-hidden="true" className="ml-3">{selected === index ? "↗" : "—"}</span></span>
                </button>
                {selected === index && <div className="border-b border-white/15 py-6 pl-[46px] lg:hidden"><PostImage post={item} className="aspect-[16/9]" /><p className="mt-5 text-sm leading-7 text-google-muted">{item.description}</p>{index === 0 ? <button type="button" onClick={onRead} className="mt-3 inline-flex min-h-11 min-w-11 items-center gap-8 text-sm underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">이 기록 펼치기 ↗</button> : <Link href={item.url} className="mt-3 inline-flex min-h-11 min-w-11 items-center gap-8 text-sm underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">원문 읽기 ↗</Link>}</div>}
                </div>
              ))}
            </section>
            <aside className="hidden min-w-0 pt-10 lg:sticky lg:top-8 lg:block lg:self-start lg:pt-8" aria-live="polite" aria-label="선택한 기록">
              <div className="mb-5 flex justify-between font-mono text-xs tracking-widest text-google-muted"><span>글의 앞면</span><span>0{selected + 1} / 07</span></div>
              <motion.div key={post.id + replayKey + String(motionEnabled && !reducedMotion)} initial={motionEnabled && !reducedMotion ? { clipPath: "inset(0 0 12% 0)" } : false} animate={{ clipPath: "inset(0 0 0 0)" }} transition={{ duration: motionEnabled && !reducedMotion ? 0.55 : 0, ease: [0.22, 1, 0.36, 1] }} className="motion-reduce:[clip-path:inset(0_0_0_0)]!"><PostImage post={post} className="aspect-[4/3]" /></motion.div>
              <p className="mt-6 text-sm leading-7 text-google-muted">{post.description}</p>
              {selected === 0 ? <button type="button" onClick={onRead} className="mt-5 inline-flex min-h-11 min-w-11 items-center gap-8 text-sm underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">이 기록 펼치기 <span aria-hidden="true">↗</span></button> : <Link href={post.url} className="mt-5 inline-flex min-h-11 min-w-11 items-center gap-8 text-sm underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">원문 읽기 <span aria-hidden="true">↗</span></Link>}
              <Brush className="mt-10 h-12 w-40" motionEnabled={motionEnabled} replayKey={replayKey} variant="dry" />
            </aside>
          </div>
        </main>
      )}
      <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-white/25 pt-7 font-mono text-xs tracking-[0.14em] text-google-muted"><span>ONLY CLEAR LATER — OU</span><span>생각은 다음 글로 이어집니다.</span></footer>
    </div>
  );
};

export { QuietIndexConcept };
