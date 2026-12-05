"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/utils/tailwind-util";
import type { ConceptProps } from "@/components/design-lab/lab-types";
import { courageExcerpt, courageQuote, labPosts } from "@/components/design-lab/lab-data";
import { PostImage } from "@/components/design-lab/lab-primitives";

const marginNotes = [
  { mark: "01", title: "오해", text: "쉬운 오해와", detail: "쉬운 오해와 힘든 이해로 믿음을 저버리지 말자.", source: "About · 오유진" },
  { mark: "02", title: "이해", text: "힘든 이해로", detail: "이해는 내게 사치가 아니다. 세상을 살아가기 위한 도구다.", source: "About · 오유진" },
  { mark: "03", title: "믿음", text: "믿음을 저버리지 말자.", detail: "바보 같은 나를 표현하는 일을 더는 피하고 싶지 않다.", source: "겁쟁이의 용기 · 본문 발췌" },
];

interface BindingProps {
  motionEnabled: boolean;
  replayKey: number;
}

const MarginBinding = ({ motionEnabled, replayKey }: BindingProps) => {
  const reducedMotion = useReducedMotion();

  return (
    <svg aria-hidden="true" viewBox="0 0 42 600" preserveAspectRatio="none" className="pointer-events-none absolute -left-4 top-0 hidden h-full w-5 overflow-visible text-google-paper/50 lg:block">
      <motion.path key={replayKey + ":" + String(motionEnabled && !reducedMotion)} d="M23 4 C18 90 25 160 19 237 S27 394 18 485 L20 592" fill="none" stroke="currentColor" strokeWidth="2.4" initial={{ pathLength: 0.02 }} animate={{ pathLength: 1 }} transition={{ duration: motionEnabled && !reducedMotion ? 1.4 : 0 }} />
      <path d="M16 24L13 84M28 103L25 164M12 190L16 266M26 292L23 360M12 403L15 463M27 489L24 558M11 568L14 594" fill="none" stroke="currentColor" strokeWidth="0.65" opacity="0.65" />
    </svg>
  );
};

const MarginaliaConcept = ({ reading, motionEnabled, replayKey, onRead, onHome }: ConceptProps) => {
  const [selectedNote, setSelectedNote] = useState(1);
  const note = marginNotes[selectedNote];
  const post = labPosts[0];

  const handleSelectNote = (event: MouseEvent<HTMLButtonElement>): void => {
    setSelectedNote(Number(event.currentTarget.dataset.note));
  };

  return (
    <div className="min-h-screen bg-google-ink px-6 pb-10 pt-7 text-google-paper sm:px-10 lg:px-16">
      <header className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-google-paper/20 pb-5">
        <button type="button" onClick={onHome} className="flex min-h-11 min-w-11 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper sm:gap-4">
          <span className="font-brand text-[40px] leading-none">ou.</span>
          <span className="border-l border-google-paper/25 pl-3 text-xs leading-5 tracking-[0.14em] sm:pl-4">오유진<br className="hidden sm:block" /><span className="hidden font-brand text-sm tracking-[0.1em] text-google-muted sm:inline">A personal journal</span></span>
        </button>
        <nav aria-label="블로그 탐색" className="flex items-center gap-1 text-xs sm:gap-8 sm:text-sm">
          <button type="button" onClick={onHome} aria-current={reading ? undefined : "page"} className="min-h-11 min-w-11 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">기록</button>
          <Link href="/about" className="flex min-h-11 min-w-11 items-center underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">쓴 사람</Link>
          <a href="/feed.xml" aria-label="RSS 구독" className="flex min-h-11 min-w-11 items-center font-brand text-lg text-google-muted underline-offset-8 hover:text-google-paper hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">RSS ↗</a>
        </nav>
      </header>

      {reading ? (
        <article className="mx-auto mt-14 grid max-w-[1200px] gap-10 lg:grid-cols-[160px_minmax(0,650px)_160px] lg:gap-12">
          <aside className="text-sm leading-7 text-google-muted">
            <button type="button" onClick={onHome} className="min-h-11 min-w-11 underline-offset-8 hover:text-google-paper hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">← 기록으로</button>
            <p className="mt-5 font-brand text-lg italic">Field note 01</p>
            <p className="mt-1">2026.07.18</p>
            <p className="font-brand text-base">Essay</p>
          </aside>
          <div className="relative min-w-0 lg:pl-8">
            <MarginBinding motionEnabled={motionEnabled} replayKey={replayKey} />
            <p className="font-brand text-sm uppercase tracking-[0.2em] text-google-muted">Hindsight / Selected writing</p>
            <h1 className="mt-5 break-keep text-[34px] font-normal leading-[1.4] sm:text-5xl">겁쟁이의 용기</h1>
            <p className="mt-5 text-base leading-7 text-google-muted">개발 뒤에 미뤄 둔 나를 돌아보기</p>
            <figure className="my-10">
              <PostImage post={post} className="aspect-video w-full object-cover" />
              <figcaption className="mt-3 text-xs leading-6 text-google-muted">겁쟁이의 용기 · 대표 이미지</figcaption>
            </figure>
            <p className="mb-4 text-xs tracking-[0.1em] text-google-muted">본문 발췌</p>
            <h2 className="mb-7 text-2xl font-normal leading-9">개발 뒤에 미뤄 둔 일</h2>
            <div className="space-y-6 text-[17px] leading-[1.95]">
              {courageExcerpt.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <blockquote className="my-12 border-l border-google-paper/35 pl-6 text-[26px] leading-[1.75]">{courageQuote}</blockquote>
            <Link href="/p/courage" className="inline-flex min-h-11 min-w-11 items-center border-b border-google-paper/60 text-base underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">원문 이어 읽기 ↗</Link>
          </div>
          <aside className="self-start border-t border-google-paper/20 pt-5 text-sm leading-7 text-google-muted lg:sticky lg:top-10 lg:mt-32">
            <p className="font-brand text-xl italic text-google-paper">In the margin</p>
            <p className="mt-4">“그중에서도 선명하게 보인 것은 나를 드러내는 일이었다.”</p>
            <p className="mt-3 text-xs">— 같은 글에서</p>
          </aside>
        </article>
      ) : (
        <main className="mx-auto max-w-[1320px]">
          <div className="mt-8 flex flex-wrap items-end justify-between gap-1 sm:mt-12 sm:gap-4">
            <h1 className="font-brand text-[64px] font-normal leading-[0.9] tracking-[-0.04em] sm:text-[112px] lg:text-[120px]">Hindsight<span className="text-google-muted">.</span></h1>
            <p className="pb-1 font-brand text-base italic text-google-muted sm:text-xl">Only Clear Later</p>
          </div>
          <section aria-label="쓴 사람의 생각" className="relative mt-6 grid gap-4 border-t border-google-paper/20 py-5 sm:mt-8 sm:gap-6 sm:py-8 lg:grid-cols-[160px_minmax(0,1fr)_230px] lg:gap-12">
            <div className="hidden text-xs leading-6 tracking-[0.08em] text-google-muted lg:block"><p className="font-brand text-lg italic text-google-paper">In the margin</p><p className="mt-3">생각을 남기는 자리</p><p>그리고 다시 읽는 시간</p></div>
            <div className="relative min-w-0 lg:pl-8">
              <MarginBinding motionEnabled={motionEnabled} replayKey={replayKey} />
              <div className="space-y-1 sm:space-y-2">
                {marginNotes.map((item, index) => (
                  <button key={item.mark} type="button" data-note={index} onClick={handleSelectNote} aria-pressed={selectedNote === index} className={cn("group flex min-h-11 min-w-11 w-fit max-w-full items-start gap-3 py-1 text-left text-[22px] leading-[1.5] underline-offset-[10px] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper sm:text-[38px] sm:leading-[1.7]", selectedNote === index ? "text-google-paper" : "text-google-paper/75")}>
                    <span className="break-keep">{item.text}</span><span className="mt-1 font-brand text-sm text-google-muted sm:mt-2">[{item.mark}]</span>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs leading-6 text-google-muted sm:mt-5">번호를 누르면 여백의 문장이 바뀝니다.</p>
            </div>
            <aside aria-live="polite" className="border-l border-google-paper/25 pl-5 lg:mt-3 lg:min-h-[150px]">
              <p className="hidden font-brand text-3xl italic text-google-paper/70 lg:block">{note.mark}</p>
              <p className="break-keep text-sm leading-7 sm:text-base sm:leading-8 lg:mt-3">{note.detail}</p>
              <p className="mt-2 text-xs leading-6 text-google-muted lg:mt-4">{note.source}</p>
            </aside>
          </section>

          <section aria-labelledby="marginalia-writing" className="mt-3 border-t border-google-paper/30 pt-7">
            <div className="mb-8 flex items-center justify-between gap-4"><h2 id="marginalia-writing" className="font-brand text-[26px] font-normal italic">Selected writing</h2><span className="text-xs tracking-[0.12em] text-google-muted">글과 그 여백</span></div>
            <div className="grid gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-14">
              <article className="min-w-0">
                <button type="button" onClick={onRead} className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-solid focus-visible:outline-google-paper">
                  <PostImage post={post} className="aspect-video w-full object-cover" />
                  <span className="mt-5 flex gap-5"><span className="font-brand text-lg italic text-google-muted">01 /</span><span className="min-w-0"><span className="block break-keep text-[25px] leading-[1.5] underline-offset-8 group-hover:underline">겁쟁이의 용기</span><span className="mt-2 block text-sm leading-7 text-google-muted">개발 뒤에 미뤄 둔 나를 돌아보기</span></span></span>
                </button>
              </article>
              <div className="space-y-8">
                {labPosts.slice(1, 4).map((item, index) => (
                  <article key={item.id} className="border-t border-google-paper/20 pt-5">
                    <div className="flex items-center justify-between gap-4 text-xs leading-6 text-google-muted"><span className="font-brand text-lg italic">0{index + 2} / {item.kind}</span><span>{item.date}</span></div>
                    <Link href={item.url} className="mt-3 block min-h-11 min-w-11 break-keep text-xl leading-[1.65] underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">{item.title}</Link>
                    <p className="mt-2 text-sm leading-7 text-google-muted">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      <footer className="mx-auto mt-20 flex max-w-[1320px] flex-wrap items-center justify-between gap-5 border-t border-google-paper/20 pt-6 text-xs leading-6 text-google-muted"><span>오유진 · FrontEnd Developer</span><span className="font-brand text-lg italic">A thought, revisited.</span></footer>
    </div>
  );
};

export { MarginaliaConcept };
