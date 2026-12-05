"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { courageExcerpt, labPosts } from "@/components/design-lab/lab-data";
import { LabWordmark, ReadingExcerpt } from "@/components/design-lab/lab-primitives";
import type { ConceptProps } from "@/components/design-lab/lab-types";
import { cn } from "@/utils/tailwind-util";

interface LetterSeamProps {
  opened: boolean;
  motionEnabled: boolean;
  replayKey: number;
}

const LetterSeam = ({ opened, motionEnabled, replayKey }: LetterSeamProps) => (
  <motion.svg key={replayKey + ":" + String(motionEnabled)} viewBox="0 0 900 100" preserveAspectRatio="none" fill="none" aria-hidden="true" className="pointer-events-none h-12 w-full text-google-paper/55 motion-reduce:!transform-none sm:h-20" initial={false} animate={{ scaleY: opened ? 0.08 : 1 }} transition={{ duration: motionEnabled ? 0.65 : 0, ease: [0.22, 1, 0.36, 1] }}>
    <path d="M4 8L447 86L895 9L895 12L451 92L447 89L443 92L4 11Z" fill="currentColor" />
    <path d="M5 15L229 53L447 91L671 52L893 16M11 6L447 81L889 7" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
    <path d="M28 13L51 18M107 27L145 34M229 48L250 51M325 66L364 73M471 82L500 77M615 57L635 54M739 33L774 27M822 19L845 15" stroke="#070707" strokeWidth="1.7" />
  </motion.svg>
);

const CorrespondenceConcept = ({ reading, motionEnabled, replayKey, onRead, onHome }: ConceptProps) => {
  const [selected, setSelected] = useState(0);
  const [opened, setOpened] = useState(false);
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;
  const post = labPosts[selected];

  const handleSelect = (event: MouseEvent<HTMLButtonElement>): void => {
    setSelected(Number(event.currentTarget.dataset.letter));
    setOpened(false);
  };
  const handleUnfold = (): void => { setOpened(!opened); };

  return (
    <div className="min-h-full bg-[#0a0a0a] px-6 pb-12 text-google-paper sm:px-10 lg:px-16">
      <header className="mx-auto flex min-h-28 max-w-[1240px] items-center justify-between gap-8 border-b border-google-paper/20">
        <button type="button" onClick={onHome} aria-label="보내는 글 홈" className="flex min-h-11 min-w-11 items-center gap-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper"><LabWordmark className="text-[46px]" /><span className="hidden border-l border-google-paper/25 pl-5 text-[11px] leading-6 tracking-wider sm:block">보내는 글<br /><span className="font-brand text-sm italic text-google-muted">Letters from OU</span></span></button>
        <div className="flex items-center gap-5 text-xs"><Link href="/about" className="flex min-h-11 items-center underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">보낸 사람</Link><button type="button" onClick={reading ? onHome : onRead} className="min-h-11 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">{reading ? "편지함 ←" : "최근 글 ↗"}</button></div>
      </header>

      {reading ? (
        <main className="mx-auto max-w-[1120px] pb-20 pt-12 sm:pt-20">
          <div className="grid gap-9 md:grid-cols-[120px_minmax(0,680px)] md:gap-16">
            <aside className="flex items-start justify-between gap-5 text-xs leading-7 text-google-muted md:block"><div><span className="font-mono text-xs tracking-widest">LETTER No.01</span><p className="mt-3">보낸 사람 OU<br />2026.07.18</p></div><span className="font-brand text-5xl italic text-google-paper/40 md:mt-12 md:block">Dear,</span></aside>
            <article className="min-w-0 md:border-l md:border-google-paper/15 md:pl-12">
              <p className="font-brand text-xl italic text-google-muted">To the reader,</p>
              <h1 className="mt-9 break-keep text-[clamp(36px,5vw,62px)] font-normal leading-[1.35] tracking-[-0.045em]">겁쟁이의 용기</h1>
              <p className="mt-5 text-sm leading-7 text-google-muted">개발 뒤에 미뤄 둔 나를 돌아보기</p>
              <div className="my-10 h-px w-20 bg-google-paper/40" />
              <ReadingExcerpt />
              <div className="mt-16 flex items-end justify-between border-t border-google-paper/20 pt-8"><div><p className="text-xs text-google-muted">다음 기록에서 만나요.</p><p className="mt-4 font-brand text-4xl italic">OU</p></div><span className="font-mono text-xs tracking-widest text-google-muted">ONLY CLEAR LATER</span></div>
            </article>
          </div>
        </main>
      ) : (
        <main className="mx-auto max-w-[1240px]">
          <section className="grid gap-8 pb-10 pt-12 md:grid-cols-[1fr_auto] md:items-end md:pb-14 md:pt-20">
            <div><p className="font-mono text-xs tracking-[0.18em] text-google-muted">FROM OU, TO YOU.</p><h1 className="mt-6 break-keep text-[clamp(40px,6vw,76px)] font-light leading-[1.3] tracking-[-0.055em]">읽는 사람에게.</h1><p className="mt-5 text-sm leading-7 text-google-muted">풀었던 문제와 지나온 마음을<br />한 편의 글에 담아 보냅니다.</p></div>
            <p className="font-brand text-2xl italic text-google-muted md:pb-1">Written, then sent.</p>
          </section>

          <section aria-label="선택한 편지" className="border border-google-paper/25 bg-[#0e0e0e]">
            <div className="flex flex-wrap items-start justify-between gap-5 px-6 pt-7 sm:px-10"><div className="font-mono text-xs leading-6 tracking-wider text-google-muted">FROM. OU<br />TO. 이 글을 읽는 당신</div><div className="text-right font-mono text-xs leading-6 tracking-wider text-google-muted"><span>No. 0{selected + 1} / 07</span><br /><time>{post.date}</time></div></div>
            <LetterSeam opened={opened} motionEnabled={animate} replayKey={replayKey} />
            <div className="grid gap-8 px-6 pb-8 pt-3 sm:px-10 md:grid-cols-[100px_minmax(0,1fr)_auto] md:gap-10 md:pb-10 md:pt-6">
              <span className="font-brand text-6xl italic leading-none text-google-paper/30 md:text-7xl">0{selected + 1}</span>
              <div className="min-w-0"><p className="mb-4 font-mono text-xs tracking-widest text-google-muted">{post.kind === "회고" ? "A PERSONAL LETTER" : "A NOTE ON MAKING"}</p><h2 className="max-w-[680px] break-keep text-[clamp(25px,3.2vw,40px)] font-normal leading-[1.5] tracking-[-0.035em]">{post.title}</h2><p className="mt-4 text-sm leading-7 text-google-muted">{post.description}</p></div>
              <button type="button" onClick={handleUnfold} aria-expanded={opened} aria-controls="correspondence-letter-content" className="min-h-11 self-end whitespace-nowrap border-b border-google-paper/45 px-1 text-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">{opened ? "접어 두기 ↑" : "조금 펼쳐 보기 ↓"}</button>
            </div>
            {opened && <motion.div id="correspondence-letter-content" key={post.id + String(animate)} initial={animate ? { clipPath: "inset(0 0 100% 0)" } : false} animate={{ clipPath: "inset(0 0 0 0)" }} transition={{ duration: animate ? 0.65 : 0, ease: [0.22, 1, 0.36, 1] }} className="border-t border-google-paper/20 px-6 py-8 motion-reduce:![clip-path:inset(0%)] sm:px-10 md:pl-[190px]"><p className="mb-5 font-mono text-xs tracking-widest text-google-muted">{selected === 0 ? "첫 문단 · 원문 발췌" : "글 소개 · 원문 설명"}</p><p className="max-w-[620px] break-keep text-base leading-8">{selected === 0 ? courageExcerpt[0] : post.description}</p>{selected === 0 ? <button type="button" onClick={onRead} className="mt-6 inline-flex min-h-11 items-center gap-10 text-sm underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">편지 이어 읽기 <span aria-hidden="true">↗</span></button> : <Link href={post.url} className="mt-6 inline-flex min-h-11 items-center gap-10 text-sm underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">원문 열기 <span aria-hidden="true">↗</span></Link>}</motion.div>}
          </section>

          <section aria-label="편지함" className="mt-12">
            <div className="mb-6 flex items-center justify-between border-b border-google-paper/25 pb-5"><h2 className="text-sm">편지함</h2><span className="font-mono text-xs tracking-widest text-google-muted">한 사람이 남긴 일곱 편</span></div>
            <div className="grid gap-x-14 md:grid-cols-2">{labPosts.map((item, index) => <button key={item.id} type="button" data-letter={index} onClick={handleSelect} aria-pressed={selected === index} className={cn("grid min-h-[100px] grid-cols-[26px_minmax(0,1fr)] items-start gap-4 border-b border-google-paper/15 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper", selected === index ? "text-google-paper" : "text-google-muted hover:text-google-paper")}><span className="pt-1 font-brand text-lg italic">{selected === index ? "↳" : "0" + (index + 1)}</span><span><span className="block break-keep text-sm leading-7">{item.title}</span><span className="mt-2 block font-mono text-xs tracking-wider">{item.date} · {item.kind}</span></span></button>)}</div>
          </section>
        </main>
      )}
      <footer className="mx-auto mt-16 flex max-w-[1240px] items-end justify-between gap-5 border-t border-google-paper/20 pt-6"><span className="font-brand text-2xl italic text-google-muted">Yours, OU.</span><span className="font-mono text-[9px] tracking-[0.15em] text-google-muted">© 2026 / PERSONAL JOURNAL</span></footer>
    </div>
  );
};

export { CorrespondenceConcept };
