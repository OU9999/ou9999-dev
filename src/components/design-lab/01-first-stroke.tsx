"use client";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";
import { labPosts } from "@/components/design-lab/lab-data";
import { Brush, LabWordmark, PostImage, ReadingExcerpt } from "@/components/design-lab/lab-primitives";
import type { ConceptProps } from "@/components/design-lab/lab-types";

const FirstStrokeConcept = ({ reading, motionEnabled, replayKey, onRead, onHome }: ConceptProps) => {
  const reducedMotion = useReducedMotion();
  const latest = labPosts[0];

  return (
    <div className="min-h-full bg-[#080808] px-6 pb-8 text-google-paper sm:px-10 lg:px-16">
      <header className="flex min-h-24 items-center justify-between border-b border-white/20">
        <button type="button" onClick={onHome} aria-label="첫 획 홈" className="inline-flex min-h-11 min-w-11 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white"><LabWordmark /></button>
        <span className="hidden font-mono text-xs tracking-[0.2em] text-google-muted sm:block">ONLY CLEAR LATER</span>
        <nav aria-label="첫 획 탐색" className="flex items-center gap-6 text-xs">
          <button type="button" onClick={onHome} className="min-h-11 min-w-11 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">기록</button>
          <button type="button" onClick={onRead} className="min-h-11 min-w-11 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">한 편 읽기 <span aria-hidden="true">↗</span></button>
        </nav>
      </header>

      {reading ? (
        <main className="mx-auto max-w-[1040px] pb-20 pt-14 md:pt-24">
          <div className="flex flex-wrap items-center gap-6 font-mono text-xs tracking-[0.2em] text-google-muted"><span>ESSAY / 01</span><time>2026.07.18</time></div>
          <h1 className="mt-7 break-keep text-[clamp(42px,7vw,96px)] font-semibold leading-[1.2] tracking-[-0.06em]">겁쟁이의 용기</h1>
          <p className="mt-6 text-sm text-google-muted">개발 뒤에 미뤄 둔 나를 돌아보기</p>
          <Brush className="mt-1 h-16 w-full max-w-[500px]" motionEnabled={motionEnabled} replayKey={replayKey} />
          <div className="mt-12 grid gap-12 md:grid-cols-[120px_1fr]">
            <aside className="border-t border-white/20 pt-5 font-mono text-xs leading-7 tracking-widest text-google-muted">OU — 글과 기록<br />2026 / JULY</aside>
            <article className="max-w-[650px]"><ReadingExcerpt /><div className="mt-14"><PostImage post={latest} /></div></article>
          </div>
        </main>
      ) : (
        <main>
          <section className="relative grid gap-8 pb-12 pt-10 md:grid-cols-[1.05fr_1fr] md:gap-14 md:pb-20 md:pt-16">
            <div className="relative z-10 flex flex-col justify-between">
              <p className="font-mono text-xs tracking-[0.18em] text-google-muted">OU의 기록 / 2023 — 2026</p>
              <div className="pb-4 pt-10 md:pt-14">
                <h1 className="break-keep text-[clamp(44px,5.9vw,88px)] font-light leading-[1.28] tracking-[-0.065em]">지나고 나서야<br /><span className="font-semibold">선명해지는 것.</span></h1>
                <Brush className="-ml-5 mt-2 h-[76px] w-[min(105%,550px)] md:-ml-8 md:h-28" motionEnabled={motionEnabled} replayKey={replayKey} />
                <p className="mt-7 max-w-[320px] text-sm leading-7 text-google-muted">개발을 하며 만난 문제와<br />그 뒤에 남은 생각을 씁니다.</p>
              </div>
              <span className="mt-8 hidden font-brand text-xl italic text-google-muted md:block">A thought, then a trace.</span>
            </div>
            <motion.div key={replayKey + ":" + String(motionEnabled && !reducedMotion)} initial={motionEnabled && !reducedMotion ? { y: 18 } : false} animate={{ y: 0 }} transition={{ duration: motionEnabled && !reducedMotion ? 0.8 : 0, ease: [0.22, 1, 0.36, 1] }} className="group relative mt-3 md:mt-14 motion-reduce:transform-none!">
              <div className="mb-5 flex justify-between font-mono text-xs tracking-[0.15em] text-google-muted"><span>가장 최근의 기록</span><span>01 / 07</span></div>
              <button type="button" onClick={onRead} className="flex w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-solid focus-visible:outline-white">
                <PostImage post={latest} className="order-2 aspect-[1.3/1] object-cover object-center transition-[filter] duration-500 group-hover:brightness-110 md:order-1" />
                <div className="order-1 mb-6 flex w-full items-start justify-between gap-5 md:order-2 md:mb-0 md:mt-6"><div><span className="font-mono text-xs tracking-widest text-google-muted">회고 — 2026.07.18</span><h2 className="mt-3 text-2xl font-semibold tracking-tight">겁쟁이의 용기</h2><p className="mt-3 text-xs text-google-muted">개발 뒤에 미뤄 둔 나를 돌아보기</p></div><span aria-hidden="true" className="pt-8 text-3xl font-light">↗</span></div>
              </button>
            </motion.div>
          </section>
          <section className="border-t border-white/25 pt-6" aria-label="이전 기록">
            <div className="mb-8 flex items-center justify-between font-mono text-xs tracking-[0.2em] text-google-muted"><span>이전의 기록</span><span>SELECTED WRITINGS</span></div>
            <div className="grid md:grid-cols-2 md:gap-x-14">{labPosts.slice(1).map((post, index) => <Link key={post.id} href={post.url} className="group flex min-h-24 items-start gap-5 border-t border-white/10 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white"><span className="pt-1 font-mono text-xs text-google-muted">0{index + 2}</span><div className="flex-1"><h2 className="break-keep text-[15px] leading-7 tracking-tight group-hover:underline group-hover:underline-offset-4">{post.title}</h2><span className="mt-2 block font-mono text-xs text-google-muted">{post.date} / {post.kind}</span></div><span aria-hidden="true" className="pt-1 text-google-muted">↗</span></Link>)}</div>
          </section>
        </main>
      )}
      <footer className="mt-14 flex items-end justify-between border-t border-white/20 pt-7 text-google-muted"><span className="font-brand text-[30px] italic tracking-tight">Only Clear Later</span><span className="pb-1 font-mono text-[11px] tracking-widest">OU © 2026</span></footer>
    </div>
  );
};

export { FirstStrokeConcept };
