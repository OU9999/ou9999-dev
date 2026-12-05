"use client";

import { useId, useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/utils/tailwind-util";
import type { ConceptProps } from "@/components/design-lab/lab-types";
import { courageExcerpt, courageQuote, labPosts } from "@/components/design-lab/lab-data";
import { PostImage } from "@/components/design-lab/lab-primitives";

const writingLayers = [
  { id: "courage", index: "01", label: "사유", english: "The inward gaze", title: "겁쟁이의 용기", description: "개발 뒤에 미뤄 둔 나를 돌아보기", date: "2026.07.18", image: "/imgs/header/courage.webp", url: "/p/courage", sentence: "그중에서도 선명하게 보인 것은 나를 드러내는 일이었다." },
  { id: "blog-app-router", index: "02", label: "개발", english: "The work of making", title: "Next.js 14 App Router 블로그 제작 후기", description: "블로그 재설계 이유와 후기", date: "2024.02.01", image: "/imgs/header/blog-app-router.webp", url: "/p/blog-app-router", sentence: "시간이 흘러 시선이 달라진 뒤에는 보이는 모습보다 기술적인 부분에 더 관심을 기울이고, 성능과 최적화 그리고 간편함에서 오는 우아함을 추구하고 싶었다." },
  { id: "2023-retrospective", index: "03", label: "시간", english: "What remains, later", title: "완성의 기준이 달라진 2023년", description: "만들고 나서야 보이기 시작한 것들", date: "2024.01.01", image: "/imgs/header/essay.webp", url: "/p/2023-retrospective", sentence: "과거의 결과가 갑자기 나빠진 게 아니라, 그때는 보이지 않았던 것이 이제 보이기 시작했다." },
];

interface GestureProps {
  motionEnabled: boolean;
  replayKey: number;
}

const PalimpsestGesture = ({ motionEnabled, replayKey }: GestureProps) => {
  const reducedMotion = useReducedMotion();
  const clipId = useId();
  const duration = motionEnabled && !reducedMotion ? 1.35 : 0;

  return (
    <svg aria-hidden="true" viewBox="0 0 1000 180" className="pointer-events-none block h-auto w-full overflow-visible text-google-paper">
      <defs><clipPath id={clipId}><motion.rect key={replayKey + ":" + String(duration > 0)} x={0} y={0} height={180} initial={duration ? { width: 0 } : false} animate={{ width: 1000 }} transition={{ duration, ease: [0.76, 0, 0.24, 1] }} /></clipPath></defs>
      <g clipPath={"url(#" + clipId + ")"}>
        <image href="/imgs/about/about-brush-underline-v1.webp" x={10} y={74} width={980} height={37} preserveAspectRatio="xMidYMid meet" transform="rotate(-5 500 90)" />
      </g>
    </svg>
  );
};

const PalimpsestConcept = ({ reading, motionEnabled, replayKey, onRead, onHome }: ConceptProps) => {
  const [activeLayer, setActiveLayer] = useState(0);
  const reducedMotion = useReducedMotion();
  const current = writingLayers[activeLayer];
  const post = labPosts[0];
  const animated = motionEnabled && !reducedMotion;

  const handleLayerChange = (event: MouseEvent<HTMLButtonElement>): void => {
    setActiveLayer(Number(event.currentTarget.dataset.layer));
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0a0a0a] text-google-paper">
      <header className="mx-6 flex flex-wrap items-center justify-between gap-3 border-b border-google-paper/25 py-5 sm:mx-10 sm:gap-4 sm:py-6 lg:mx-16">
        <button type="button" onClick={onHome} className="flex min-h-11 min-w-11 items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper sm:gap-3"><span className="font-brand text-[40px] italic leading-none sm:text-[48px]">ou.</span><span className="border-l border-google-paper/25 pl-3 font-brand text-xs uppercase tracking-[0.12em] text-google-muted sm:ml-2 sm:pl-4 sm:text-sm sm:tracking-[0.17em]">Hindsight<br className="hidden sm:block" /><span className="hidden text-xs tracking-[0.13em] sm:inline">Only Clear Later</span></span></button>
        <nav aria-label="블로그 탐색" className="flex items-center gap-3 text-xs sm:gap-6 sm:text-sm"><button type="button" onClick={onHome} aria-current={reading ? undefined : "page"} className="min-h-11 min-w-11 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">글의 층위</button><Link href="/about" className="flex min-h-11 min-w-11 items-center underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">오유진 ↗</Link></nav>
      </header>

      {reading ? (
        <article className="mx-auto max-w-[1100px] px-6 pb-20 pt-12 sm:px-10 sm:pt-16">
          <button type="button" onClick={onHome} className="min-h-11 min-w-11 text-sm text-google-muted underline-offset-8 hover:text-google-paper hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">← 글의 층위로</button>
          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_180px] md:items-end">
            <div><p className="font-brand text-lg italic text-google-muted">01 / The inward gaze</p><h1 className="mt-5 break-keep text-[40px] font-normal leading-[1.35] sm:text-[64px]">겁쟁이의 용기</h1><p className="mt-6 text-base leading-8 text-google-muted">개발 뒤에 미뤄 둔 나를 돌아보기</p></div>
            <div className="text-sm leading-7 text-google-muted"><p>2026.07.18</p><p>Essay · 오유진</p><p className="mt-3 text-xs">본문 발췌</p></div>
          </div>
          <div className="-ml-3 mt-3 max-w-[690px]"><PalimpsestGesture motionEnabled={motionEnabled} replayKey={replayKey} /></div>
          <PostImage post={post} className="mt-5 aspect-video w-full object-cover" />
          <div className="mx-auto mt-12 max-w-[624px]">
            <h2 className="mb-7 text-[26px] font-normal leading-10">개발 뒤에 미뤄 둔 일</h2>
            <div className="space-y-7 text-[17px] leading-[1.95]">{courageExcerpt.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            <blockquote className="my-12 border-y border-google-paper/25 py-8 text-[27px] leading-[1.8]">{courageQuote}</blockquote>
            <Link href="/p/courage" className="inline-flex min-h-11 min-w-11 items-center border-b border-google-paper/60 text-base underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">원문 이어 읽기 ↗</Link>
          </div>
        </article>
      ) : (
        <main>
          <section className="mx-auto max-w-[1440px] px-6 pb-7 pt-8 sm:px-10 sm:pb-12 sm:pt-16 lg:px-16">
            <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-end">
              <div><p className="text-xs tracking-[0.16em] text-google-muted">회고와 기술의 기록</p><h1 className="mt-5 font-brand text-[64px] font-normal leading-[0.9] tracking-[-0.04em] sm:text-[112px] lg:text-[140px]">Only clear<br /><span className="ml-[15%] italic">later.</span></h1></div>
              <div className="hidden lg:block lg:pb-2"><p className="text-base leading-8">쉬운 오해와 힘든 이해로<br />믿음을 저버리지 말자.</p><p className="mt-4 text-xs leading-6 text-google-muted">오유진 · FrontEnd Developer</p></div>
            </div>
            <div className="-ml-3 -mt-3 max-w-[900px] sm:-mt-5"><PalimpsestGesture motionEnabled={motionEnabled} replayKey={replayKey + activeLayer} /></div>
            <div className="mt-0 grid grid-cols-3 border-t border-google-paper/25 sm:mt-2" aria-label="기록의 층위">
              {writingLayers.map((layer, index) => (
                <button key={layer.id} type="button" onClick={handleLayerChange} data-layer={index} aria-pressed={activeLayer === index} className={cn("relative flex min-h-[76px] min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1 border-b py-4 text-left transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-google-paper sm:min-h-[90px] sm:py-5", activeLayer === index ? "border-google-paper text-google-paper" : "border-google-paper/20 text-google-muted hover:text-google-paper")}>
                  <span className="font-brand text-sm italic sm:text-lg">{layer.index}</span><span className="text-lg sm:text-2xl">{layer.label}</span><span className="hidden w-full font-brand text-sm italic sm:block">{layer.english}</span>
                  {activeLayer === index && <span aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-8 -rotate-2 bg-google-paper" />}
                </button>
              ))}
            </div>
          </section>

          <section aria-label="선택한 기록" className="relative mx-auto grid max-w-[1440px] gap-7 px-6 pb-16 sm:px-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-16">
            <div aria-live="polite" className="relative min-w-0 pt-2">
              <span aria-hidden="true" className="pointer-events-none absolute -top-5 right-0 select-none font-brand text-[220px] italic leading-none text-google-paper/[0.035]">{current.index}</span>
              <p className="relative font-brand text-sm uppercase tracking-[0.16em] text-google-muted">{current.english}</p>
              <h2 className="relative mt-6 break-keep text-[32px] font-normal leading-[1.5] sm:text-[40px] lg:text-[44px]">{current.title}</h2>
              <p className="relative mt-5 text-base leading-8 text-google-muted">{current.description}</p>
              <p className="relative mt-7 text-xs leading-6 tracking-[0.08em] text-google-muted">{current.date}</p>
              {activeLayer === 0 ? <button type="button" onClick={onRead} className="relative mt-7 inline-flex min-h-11 min-w-11 items-center gap-10 border-b border-google-paper/60 text-sm underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">이 글 읽기 <span aria-hidden="true">↗</span></button> : <Link href={current.url} className="relative mt-7 inline-flex min-h-11 min-w-11 items-center gap-10 border-b border-google-paper/60 text-sm underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">원문 읽기 <span aria-hidden="true">↗</span></Link>}
            </div>
            <figure className="relative min-w-0 pt-3 lg:pt-0">
              <div aria-hidden="true" className="absolute left-3 top-0 h-2 w-[92%] bg-google-paper/10 lg:-top-3 lg:left-4" />
              <div aria-hidden="true" className="absolute left-6 top-0 h-1 w-[84%] bg-google-paper/20 lg:-top-6 lg:left-8" />
              <motion.div key={current.id + replayKey + String(animated)} initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: animated ? 0.85 : 0, ease: [0.76, 0, 0.24, 1] }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={current.image} alt={current.title + " 대표 이미지"} width={1600} height={900} className="aspect-video w-full object-cover" />
              </motion.div>
              <figcaption className="mt-5 border-l border-google-paper/30 pl-4"><p className="text-[15px] leading-8">“{current.sentence}”</p><p className="mt-3 text-xs text-google-muted">— {current.title} · 본문 발췌</p></figcaption>
            </figure>
          </section>

          <section aria-labelledby="palimpsest-index" className="mx-6 border-t border-google-paper/25 py-8 sm:mx-10 lg:mx-16">
            <div className="mx-auto max-w-[1312px]"><div className="flex items-center justify-between gap-4"><h2 id="palimpsest-index" className="font-brand text-[28px] font-normal italic">Other layers</h2><p className="text-xs text-google-muted">남겨 둔 기록들</p></div>
              <div className="mt-8 grid gap-x-10 md:grid-cols-2">{labPosts.slice(1, 5).map((item, index) => <article key={item.id} className="flex min-w-0 gap-5 border-t border-google-paper/15 py-6"><span className="pt-1 font-brand text-lg italic text-google-muted">0{index + 2}</span><div className="min-w-0"><Link href={item.url} className="block min-h-11 min-w-11 break-keep text-lg leading-[1.8] underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">{item.title}</Link><p className="mt-2 text-xs leading-6 text-google-muted">{item.date} · {item.kind}</p></div></article>)}</div>
            </div>
          </section>
        </main>
      )}

      <footer className="mx-6 mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-google-paper/25 py-8 text-xs leading-6 text-google-muted sm:mx-10 lg:mx-16"><span>오유진의 기록</span><span className="font-brand text-xl italic text-google-paper">Only Clear Later.</span><a href="/feed.xml" className="flex min-h-11 min-w-11 items-center underline-offset-8 hover:text-google-paper hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-google-paper">RSS ↗</a></footer>
    </div>
  );
};

export { PalimpsestConcept };
