"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ConceptProps } from "@/components/design-lab/lab-types";
import { cn } from "@/utils/tailwind-util";

const noteEntries = [
  { number: "02", category: "기술", title: "Next.js에서 동적 이미지 플레이스홀더 구현하기", description: "빌드 단계에서 이미지별 blur placeholder를 미리 생성한 과정", date: "2024.02.08", href: "/p/dynamic-image-placeholder" },
  { number: "03", category: "기술", title: "Next.js 14 App Router 블로그 제작 후기", description: "블로그 재설계 이유와 후기", date: "2024.02.01", href: "/p/blog-app-router" },
  { number: "04", category: "회고", title: "완성의 기준이 달라진 2023년", description: "만들고 나서야 보이기 시작한 것들", date: "2024.01.01", href: "/p/2023-retrospective" },
];

const openingParagraphs = [
  "내가 가장 잘한다고 여긴 일을 AI가 더 잘하는 듯했다. 두렵고 불안했다. 코드를 만들고 개발 방법을 나누던 문화의 의미가 앞으로도 같을지 의문이 들었고, 개발자라는 익숙한 역할도 함께 흔들리는 기분이었다.",
  "내게 개발은 오래 쌓아 온 능력이었다. 동시에 사람의 문제보다 내가 다루기 편한 영역이기도 했다. 나와 다른 생각을 가진 사람을 이해하는 일에 비하면 코드를 이해하고 문제를 푸는 일이 편했다. 그런 일 앞에서 나는 개발이 내게 주어진 임무라고 생각하며 한 발 물러나곤 했다.",
  "AI가 흔든 것은 코드를 쓰는 방식만이 아니었다. 익숙한 역할이 흔들리자 그 뒤에 미뤄 둔 일들도 보이기 시작했다.",
];

const FieldNotesConcept = ({ reading, motionEnabled, replayKey, onRead, onHome }: ConceptProps) => {
  const [filter, setFilter] = useState("전체");
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;
  const entries = noteEntries.filter((entry) => filter === "전체" || entry.category === filter);

  const handleFilter = (event: MouseEvent<HTMLButtonElement>): void => {
    setFilter(event.currentTarget.value);
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-google-paper">
      <header className="mx-auto flex min-h-24 max-w-[1248px] flex-wrap items-center justify-between gap-3 px-6 py-5 md:px-12">
        <button onClick={onHome} className="min-h-11 text-left font-brand text-[30px] leading-none tracking-[-0.04em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white" aria-label="Field Notes 홈으로">OU<span className="ml-1 font-mono text-[12px] tracking-normal">9999</span></button>
        <div className="flex items-center gap-6 font-mono text-xs text-google-muted">
          <span className="hidden sm:inline">A PERSONAL FIELD JOURNAL</span>
          <Link href="/about" className="inline-flex min-h-11 items-center text-google-paper decoration-white/40 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">About ↗</Link>
        </div>
      </header>

      {reading ? (
        <main className="mx-auto max-w-[1248px] px-6 pb-24 pt-10 md:px-12 md:pt-20">
          <div className="grid gap-10 md:grid-cols-[112px_minmax(0,1fr)] lg:grid-cols-[164px_minmax(0,1fr)]">
            <aside className="flex items-start justify-between gap-4 border-t border-google-paper/20 pt-5 md:block">
              <p className="font-mono text-xs leading-6 text-google-muted">FIELD NOTE<br />001 / ESSAY</p>
              <button onClick={onHome} className="min-h-11 text-sm text-google-paper underline decoration-google-paper/40 underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white md:mt-10">← 목차로</button>
            </aside>
            <article className="min-w-0">
              <div className="flex flex-wrap gap-4 font-mono text-xs text-google-muted"><span>2026.07.18</span><span>OU9999</span><span>원문 발췌</span></div>
              <h1 className="mt-6 break-keep text-[40px] font-normal leading-[1.35] tracking-[-0.04em] md:text-[64px]">겁쟁이의 용기</h1>
              <p className="mt-4 text-base leading-7 text-google-muted">개발 뒤에 미뤄 둔 나를 돌아보기</p>
              <div className="relative mt-10 aspect-[16/9] overflow-hidden border border-google-paper/10">
                <Image src="/imgs/header/courage.webp" alt="흑연색 공간에 겹쳐 남은 구아슈 붓결" fill sizes="(max-width: 767px) 100vw, 900px" className="object-cover" />
              </div>
              <div className="mt-12 grid gap-8 lg:grid-cols-[84px_minmax(0,624px)] lg:gap-10">
                <div className="font-mono text-xs leading-6 text-google-muted">01 —<br className="hidden lg:block" /> 개발 뒤에<br className="hidden lg:block" /> 미뤄 둔 일</div>
                <div>
                  <h2 className="mb-7 text-2xl leading-9">개발 뒤에 미뤄 둔 일</h2>
                  {openingParagraphs.map((paragraph) => <p key={paragraph} className="mb-6 break-keep text-[17px] leading-[1.95]">{paragraph}</p>)}
                  <p className="mt-10 font-mono text-xs leading-6 text-google-muted">「겁쟁이의 용기」 첫 세 문단</p>
                  <Link href="/p/courage" className="mt-5 inline-flex min-h-11 items-center border-b border-google-paper/50 text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">원문 계속 읽기 ↗</Link>
                </div>
              </div>
            </article>
          </div>
        </main>
      ) : (
        <main className="mx-auto max-w-[1248px] px-6 pb-20 md:px-12">
          <section className="relative grid gap-5 border-t border-google-paper/25 pb-12 pt-7 md:grid-cols-[112px_minmax(0,1fr)] md:gap-8 md:pb-16 lg:grid-cols-[164px_minmax(0,1fr)]">
            <div className="flex justify-between font-mono text-[12px] leading-6 tracking-[0.12em] text-google-muted md:block"><p>VOLUME 05<br className="hidden md:block" /><span className="ml-3 md:ml-0">2024—2026</span></p><p className="md:mt-12">개발 · 기록 · 회고</p></div>
            <div className="min-w-0">
              <p className="font-mono text-xs tracking-[0.15em] text-google-muted">HINDSIGHT / ONLY CLEAR LATER</p>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
                <h1 className="font-brand text-[76px] font-normal leading-[0.88] tracking-[-0.05em] sm:text-[110px] lg:text-[150px]">Field notes<span className="text-google-muted">.</span></h1>
                <p className="max-w-48 pb-1 text-sm leading-7 text-google-muted">만들고 나서야<br />보이기 시작한 것들</p>
              </div>
              <motion.div key={replayKey + ":" + String(animate)} initial={animate ? { clipPath: "inset(0 100% 0 0)" } : false} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: animate ? 1.1 : 0, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none relative mt-6 h-12 w-4/5 max-w-[500px] motion-reduce:[clip-path:inset(0)] md:mt-9 md:h-16" aria-hidden="true">
                <Image src="/imgs/header/home-brush-hard-chalk-steel-v1.png" alt="" fill sizes="500px" className="object-contain object-left opacity-80 grayscale" />
              </motion.div>
            </div>
          </section>

          <section className="grid gap-6 border-t border-google-paper/20 pt-7 md:grid-cols-[112px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[164px_minmax(0,1fr)]" aria-labelledby="field-feature-title">
            <div className="flex items-center justify-between md:block">
              <p className="font-mono text-xs text-google-muted">01 / LATEST</p>
              <p className="font-brand text-xl text-google-muted md:mt-5">Essay</p>
            </div>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10">
              <button onClick={onRead} className="group relative aspect-[16/9] w-full overflow-hidden border border-google-paper/10 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white" aria-label="겁쟁이의 용기 읽기 시안 열기">
                <Image src="/imgs/header/courage.webp" alt="흑연색 공간에 겹쳐 남은 구아슈 붓결" fill sizes="(max-width: 767px) 100vw, 600px" className="object-cover" />
                <span className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center border border-white/40 bg-black/40 font-brand text-xl text-white transition-colors group-hover:bg-black/70">↗</span>
              </button>
              <div className="flex flex-col justify-between">
                <div><p className="font-mono text-xs text-google-muted">2026.07.18 — ESSAY</p><h2 id="field-feature-title" className="mt-5 text-[30px] font-normal leading-[1.4] tracking-[-0.035em] md:text-[36px]"><button onClick={onRead} className="min-h-11 text-left underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">겁쟁이의 용기</button></h2><p className="mt-4 text-[15px] leading-7 text-google-muted">개발 뒤에 미뤄 둔 나를 돌아보기</p></div>
                <button onClick={onRead} className="mt-8 flex min-h-11 w-fit items-center gap-8 border-b border-google-paper/30 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">기록 펼치기 <span aria-hidden="true">↗</span></button>
              </div>
            </div>
          </section>

          <section className="mt-12 grid gap-6 md:grid-cols-[112px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[164px_minmax(0,1fr)]" aria-label="지난 기록">
            <p className="pt-4 font-mono text-xs text-google-muted">MORE NOTES</p>
            <div>
              <div className="flex flex-wrap gap-7 border-b border-google-paper/20 pb-3" aria-label="기록 분류">
                {["전체", "기술", "회고"].map((category) => <button key={category} value={category} onClick={handleFilter} aria-pressed={filter === category} className={cn("relative min-h-11 min-w-11 text-sm underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white", filter === category ? "text-google-paper underline" : "text-google-muted hover:text-google-paper")}>{category}</button>)}
              </div>
              <div aria-live="polite">
                {entries.map((entry) => <article key={entry.number} className="grid grid-cols-[28px_minmax(0,1fr)] gap-4 border-b border-google-paper/15 py-6 md:grid-cols-[36px_minmax(0,1fr)_100px] md:gap-5"><span className="pt-1 font-mono text-xs text-google-muted">{entry.number}</span><div><h3 className="break-keep text-xl leading-8"><Link href={entry.href} className="inline-block min-h-11 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">{entry.title}</Link></h3><p className="mt-2 text-sm leading-6 text-google-muted">{entry.description}</p></div><p className="col-start-2 font-mono text-xs leading-6 text-google-muted md:col-start-3 md:pt-1">{entry.date}<br /><span>{entry.category}</span></p></article>)}
              </div>
            </div>
          </section>
          <footer className="mt-16 flex flex-wrap items-start justify-between gap-6 border-t border-google-paper/20 pt-6"><p className="font-brand text-2xl">OU9999 — Hindsight</p><p className="text-xs leading-6 text-google-muted">Only Clear Later<br />개발과 회고를 담는 개인 기록</p></footer>
        </main>
      )}
    </div>
  );
};

export { FieldNotesConcept };
