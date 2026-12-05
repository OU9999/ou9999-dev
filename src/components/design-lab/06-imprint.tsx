"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ConceptProps } from "@/components/design-lab/lab-types";
import { cn } from "@/utils/tailwind-util";

const imprintParagraphs = [
  "내가 가장 잘한다고 여긴 일을 AI가 더 잘하는 듯했다. 두렵고 불안했다. 코드를 만들고 개발 방법을 나누던 문화의 의미가 앞으로도 같을지 의문이 들었고, 개발자라는 익숙한 역할도 함께 흔들리는 기분이었다.",
  "내게 개발은 오래 쌓아 온 능력이었다. 동시에 사람의 문제보다 내가 다루기 편한 영역이기도 했다. 나와 다른 생각을 가진 사람을 이해하는 일에 비하면 코드를 이해하고 문제를 푸는 일이 편했다. 그런 일 앞에서 나는 개발이 내게 주어진 임무라고 생각하며 한 발 물러나곤 했다.",
  "AI가 흔든 것은 코드를 쓰는 방식만이 아니었다. 익숙한 역할이 흔들리자 그 뒤에 미뤄 둔 일들도 보이기 시작했다.",
];

const ImprintConcept = ({ reading, motionEnabled, replayKey, onRead, onHome }: ConceptProps) => {
  const [selected, setSelected] = useState("essay");
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;

  const handleEssay = (): void => { setSelected("essay"); };
  const handleTech = (): void => { setSelected("tech"); };

  return (
    <div className="min-h-screen overflow-hidden bg-[#080808] text-google-paper">
      <header className="mx-auto flex min-h-24 max-w-[1400px] flex-wrap items-center justify-between gap-3 px-6 py-5 md:px-12">
        <button onClick={onHome} className="min-h-11 font-brand text-[29px] tracking-[-0.04em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white" aria-label="Imprint 홈으로">OU9999<span className="ml-3 font-mono text-[12px] tracking-normal text-google-muted">/ IMPRINT</span></button>
        <Link href="/about" className="inline-flex min-h-11 items-center gap-5 text-sm underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">About <span aria-hidden="true">↗</span></Link>
      </header>

      {reading ? (
        <main className="pb-24">
          <div className="mx-auto max-w-[840px] px-6 pt-10 md:pt-20">
            <button onClick={onHome} className="min-h-11 font-mono text-xs text-google-muted underline-offset-8 hover:text-google-paper hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">← IMPRINT / 목차로</button>
            <p className="mt-10 font-mono text-xs tracking-[0.16em] text-google-muted">ESSAY — 2026.07.18</p>
            <h1 className="mt-5 break-keep text-[42px] font-normal leading-[1.3] tracking-[-0.05em] md:text-[76px]">겁쟁이의 용기</h1>
            <p className="mt-5 text-base leading-7 text-google-muted">개발 뒤에 미뤄 둔 나를 돌아보기</p>
          </div>
          <motion.div key={replayKey + ":" + String(animate)} initial={animate ? { clipPath: "inset(0 100% 0 0)" } : false} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: animate ? 0.9 : 0 }} aria-hidden="true" className="pointer-events-none relative mx-auto mt-6 h-12 max-w-[1080px] motion-reduce:[clip-path:inset(0)] md:h-20">
            <Image src="/imgs/header/home-brush-hard-chalk-steel-v1.png" alt="" fill sizes="1080px" className="object-contain opacity-60 grayscale" />
          </motion.div>
          <article className="mx-auto mt-8 max-w-[672px] px-6">
            <p className="mb-8 border-b border-google-paper/20 pb-5 font-mono text-xs text-google-muted">OU9999 / 원문 발췌 / 첫 세 문단</p>
            <h2 className="mb-8 break-keep text-[26px] leading-10">개발 뒤에 미뤄 둔 일</h2>
            {imprintParagraphs.map((paragraph) => <p key={paragraph} className="mb-7 break-keep text-[17px] leading-[2]">{paragraph}</p>)}
            <figure className="relative my-12 aspect-video overflow-hidden"><Image src="/imgs/post/courage/shelter.webp" alt="어두운 공간 사이로 난 가느다란 빛과 화면 아래 남은 노트북 가장자리" fill sizes="672px" className="object-cover" /></figure>
            <Link href="/p/courage" className="inline-flex min-h-11 items-center gap-10 border-b border-google-paper/50 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">원문 계속 읽기 <span aria-hidden="true">↗</span></Link>
          </article>
        </main>
      ) : (
        <main>
          <section className="relative mx-auto grid max-w-[1400px] gap-8 px-6 pb-12 pt-7 md:px-12 md:pb-20 md:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-center lg:gap-0" aria-labelledby="imprint-heading">
            <div className="relative z-10">
              <p className="font-mono text-[12px] tracking-[0.2em] text-google-muted">ONLY CLEAR LATER</p>
              <h1 id="imprint-heading" className="mt-5 font-brand text-[98px] font-normal leading-[0.79] tracking-[-0.065em] sm:text-[144px] lg:text-[184px] xl:text-[210px]">Hind<br /><span className="ml-9 sm:ml-14">sight.</span></h1>
              <p className="mt-10 max-w-72 text-sm leading-7 text-google-muted">개발과 회고.<br />만들고 나서야 보이기 시작한 것들.</p>
              <button type="button" onClick={onRead} className="mt-6 flex min-h-11 items-center gap-5 text-left text-sm underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white lg:hidden"><span className="font-mono text-xs text-google-muted">최근 글</span>겁쟁이의 용기 <span aria-hidden="true">↗</span></button>
            </div>
            <motion.div key={replayKey + ":" + String(animate)} initial={animate ? { clipPath: "inset(0 0 100% 0)", scale: 1.04 } : false} animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }} transition={{ duration: animate ? 1.2 : 0, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto aspect-[1.4] w-full max-w-[640px] motion-reduce:[clip-path:inset(0)] motion-reduce:transform-none lg:mt-8" aria-hidden="true">
              <Image src="/imgs/header/ou-symbol-negative-space-v1.webp" alt="" fill sizes="(max-width:1023px) 640px, 50vw" className="object-contain grayscale" priority />
              <div className="absolute inset-x-0 bottom-0 flex justify-between border-t border-google-paper/15 pt-4 font-mono text-[12px] tracking-[0.1em] text-google-muted"><span>A MARK LEFT BY HAND</span><span>OU / 9999</span></div>
            </motion.div>
          </section>

          <section className="border-t border-google-paper/25" aria-labelledby="imprint-selected">
            <div className="mx-auto max-w-[1400px] px-6 md:px-12">
              <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                <h2 id="imprint-selected" className="font-mono text-xs tracking-[0.12em] text-google-muted">SELECTED WRITINGS</h2>
                <div className="flex gap-6" aria-label="추천 글 종류"><button onClick={handleEssay} aria-pressed={selected === "essay"} className={cn("min-h-11 min-w-11 text-sm underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white", selected === "essay" ? "text-google-paper underline" : "text-google-muted")}>회고</button><button onClick={handleTech} aria-pressed={selected === "tech"} className={cn("min-h-11 min-w-11 text-sm underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white", selected === "tech" ? "text-google-paper underline" : "text-google-muted")}>기술</button></div>
              </div>

              <div className="grid border-t border-google-paper/15 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
                <div className="min-w-0 border-b border-google-paper/15 py-8 lg:border-r lg:border-b-0 lg:py-10 lg:pr-12" aria-live="polite">
                  <motion.div key={selected + String(animate)} initial={animate ? { clipPath: "inset(0 0 100% 0)" } : false} animate={{ clipPath: "inset(0 0 0 0)" }} transition={{ duration: animate ? 0.65 : 0, ease: [0.22, 1, 0.36, 1] }} className="relative aspect-video w-full overflow-hidden motion-reduce:[clip-path:inset(0)]"><Image src={selected === "essay" ? "/imgs/header/courage.webp" : "/imgs/header/blog-app-router.webp"} alt={selected === "essay" ? "흑연색 공간에 겹쳐 남은 구아슈 붓결" : "접힌 면 사이에 남은 밝은 안료의 흔적"} fill sizes="(max-width:1023px) 100vw, 700px" className="object-cover" /></motion.div>
                </div>
                <div className="flex min-w-0 flex-col justify-between py-8 lg:p-10 lg:pr-0" aria-live="polite">
                  <div><p className="font-mono text-xs text-google-muted">{selected === "essay" ? "01 / ESSAY — 2026.07.18" : "02 / DEVELOPMENT — 2024.02.01"}</p><h3 className="mt-6 break-keep text-[30px] font-normal leading-[1.5] tracking-[-0.04em] md:text-[40px]">{selected === "essay" ? <button onClick={onRead} className="min-h-11 text-left underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">겁쟁이의 용기</button> : <Link href="/p/blog-app-router" className="inline-block min-h-11 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">Next.js 14 App Router 블로그 제작 후기</Link>}</h3><p className="mt-4 text-[15px] leading-7 text-google-muted">{selected === "essay" ? "개발 뒤에 미뤄 둔 나를 돌아보기" : "블로그 재설계 이유와 후기"}</p></div>
                  {selected === "essay" ? <button onClick={onRead} className="mt-8 flex min-h-11 w-fit items-center gap-12 border-b border-google-paper/40 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">글 펼치기 <span aria-hidden="true">↗</span></button> : <Link href="/p/blog-app-router" className="mt-8 flex min-h-11 w-fit items-center gap-12 border-b border-google-paper/40 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">원문 읽기 <span aria-hidden="true">↗</span></Link>}
                </div>
              </div>
            </div>
          </section>

          <footer className="mx-auto mt-12 max-w-[1400px] px-6 pb-12 md:px-12 md:pb-16"><div className="flex flex-wrap justify-between gap-6 border-t border-google-paper/20 pt-6"><p className="font-brand text-3xl">Leave a trace.</p><p className="font-mono text-[12px] leading-6 tracking-[0.1em] text-google-muted">OU9999 / PERSONAL WRITINGS<br />HINDSIGHT — ONLY CLEAR LATER</p></div></footer>
        </main>
      )}
    </div>
  );
};

export { ImprintConcept };
