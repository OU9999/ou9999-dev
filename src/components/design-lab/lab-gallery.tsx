"use client";

import { useRef, useState, type ChangeEvent, type MouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { labConcepts } from "@/components/design-lab/lab-data";
import { useLabIsolation } from "@/components/design-lab/lab-isolation";
import type { LabConcept } from "@/components/design-lab/lab-types";
import { cn } from "@/utils/tailwind-util";

interface ConceptCardProps { concept: LabConcept; onCompare: (event: MouseEvent<HTMLButtonElement>) => void; }
const ConceptCard = ({ concept, onCompare }: ConceptCardProps) => (
  <article className="group min-w-0 border-t border-white/25 pt-5">
    <div className="mb-5 flex items-end justify-between gap-5"><div className="flex items-baseline gap-4"><span className="font-mono text-[10px] text-google-muted">{concept.id}</span><h2 className="text-[25px] font-light tracking-tight">{concept.title}</h2></div><span className="font-brand text-[17px] italic text-google-muted">{concept.english}</span></div>
    <Link href={"/test/design-lab/" + concept.slug} aria-label={concept.title + " 시안 열기"} className="block overflow-hidden border border-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">
      <div className="aspect-[16/11] overflow-hidden transition-[filter] duration-500 group-hover:brightness-110"><Image src={"/imgs/design-lab/" + concept.slug + ".webp"} width={960} height={667} alt={concept.title + " 실제 시안 미리보기"} className="h-full w-full object-cover object-top" /></div>
    </Link>
    <p className="mt-6 text-sm leading-7 text-google-muted">{concept.description}</p>
    <p className="mt-2 font-mono text-[10px] leading-6 tracking-wide text-google-paper/70">{concept.gesture}</p>
    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2"><Link href={"/test/design-lab/" + concept.slug} className="flex min-h-11 min-w-11 items-center gap-7 text-xs underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-white">직접 둘러보기 <span aria-hidden="true">↗</span></Link><button type="button" data-slug={concept.slug} onClick={onCompare} className="min-h-11 min-w-11 px-2 text-xs text-google-muted hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-white">비교에 담기 +</button></div>
  </article>
);

const LabGallery = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const comparisonRef = useRef<HTMLElement>(null);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [leftSlug, setLeftSlug] = useState("first-stroke");
  const [rightSlug, setRightSlug] = useState("marginalia");
  const [view, setView] = useState("home");
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [narrow, setNarrow] = useState(false);
  const [replay, setReplay] = useState(0);

  const handleToggleComparison = (): void => { setComparisonOpen((value) => !value); };
  const handleLeftChange = (event: ChangeEvent<HTMLSelectElement>): void => { setLeftSlug(event.target.value); };
  const handleRightChange = (event: ChangeEvent<HTMLSelectElement>): void => { setRightSlug(event.target.value); };
  const handleHome = (): void => { setView("home"); };
  const handleReading = (): void => { setView("reading"); };
  const handleToggleMotion = (): void => { setMotionEnabled((value) => !value); };
  const handleToggleWidth = (): void => { setNarrow((value) => !value); };
  const handleReplay = (): void => { setReplay((value) => value + 1); };
  const handleCardCompare = (event: MouseEvent<HTMLButtonElement>): void => {
    const slug = event.currentTarget.dataset.slug;
    if (!slug) return;
    setRightSlug(slug);
    setComparisonOpen(true);
    requestAnimationFrame(() => { comparisonRef.current?.scrollIntoView({ block: "start" }); });
  };
  const query = "?embed=1&view=" + view + "&motion=" + (motionEnabled ? "on" : "off") + "&replay=" + replay;

  useLabIsolation(rootRef);

  return (
    <div ref={rootRef} data-design-lab="gallery" data-lab-scroll className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-[#0a0a0a] px-6 pb-16 font-sans text-google-paper [body:has(&)>header]:invisible [body:has(&)>footer]:invisible sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1536px]">
        <header className="flex min-h-24 items-center justify-between gap-6 border-b border-white/25"><Link href="/test/design-lab" className="min-h-11 min-w-11 py-3 font-brand text-[28px] leading-none tracking-tight focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-solid focus-visible:outline-white">ou. <span className="ml-3 font-mono text-[9px] uppercase tracking-[0.15em] text-google-muted">Design studies</span></Link><Link href="/" className="flex min-h-11 min-w-11 items-center text-xs text-google-muted hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-solid focus-visible:outline-white">현재 블로그 ↗</Link></header>
        <main>
          <section className="grid gap-10 pb-16 pt-14 md:grid-cols-[1.4fr_0.6fr] md:pb-20 md:pt-20">
            <div><p className="font-mono text-[10px] tracking-[0.18em] text-google-muted">OU — EIGHT DIRECTIONS / 2026</p><h1 className="mt-6 break-keep text-[clamp(37px,5.7vw,78px)] font-light leading-[1.27] tracking-[-0.06em]">어디에 붓을<br /><span className="font-semibold">놓을까.</span></h1></div>
            <div className="self-end"><p className="max-w-[360px] text-sm leading-8 text-google-muted">개발과 회고를 쓰는 한 사람의 블로그.<br />같은 글과 재료를 여덟 가지 방식으로 엮었습니다. 홈에서 느낀 인상이 읽는 순간에도 남는지 살펴보세요.</p><button type="button" onClick={handleToggleComparison} aria-expanded={comparisonOpen} className="mt-7 flex min-h-12 items-center justify-between gap-12 border-b border-white/60 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">{comparisonOpen ? "비교 접기" : "두 시안 나란히 비교"}<span aria-hidden="true">{comparisonOpen ? "−" : "+"}</span></button></div>
          </section>
          <section ref={comparisonRef} aria-label="시안 비교" className={cn("scroll-mt-6 border-t border-white/25 py-8", !comparisonOpen && "hidden")}>
            <div className="mb-7 flex flex-wrap items-center justify-between gap-6"><h2 className="text-2xl font-light tracking-tight">같은 글, 다른 인상.</h2><div className="flex flex-wrap items-center gap-1 font-mono text-[10px]"><button type="button" onClick={handleHome} aria-pressed={view === "home"} className={cn("min-h-11 min-w-11 px-3 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white", view === "home" ? "text-white underline underline-offset-4" : "text-google-muted")}>홈</button><button type="button" onClick={handleReading} aria-pressed={view === "reading"} className={cn("min-h-11 min-w-11 px-3 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white", view === "reading" ? "text-white underline underline-offset-4" : "text-google-muted")}>읽기</button><button type="button" onClick={handleToggleWidth} aria-pressed={narrow} className="min-h-11 min-w-11 px-3 text-google-muted focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white">{narrow ? "최대 390px" : "가득 채우기"}</button><button type="button" onClick={handleToggleMotion} aria-pressed={motionEnabled} className="min-h-11 min-w-11 px-3 text-google-muted focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white">{motionEnabled ? "모션 켬" : "모션 끔"}</button><button type="button" onClick={handleReplay} className="min-h-11 min-w-11 px-3 text-google-muted focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white">↻ 재생</button></div></div>
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="min-w-0"><label htmlFor="compare-left" className="mb-2 block font-mono text-[10px] tracking-widest text-google-muted">왼쪽 시안</label><select id="compare-left" value={leftSlug} onChange={handleLeftChange} className="mb-5 min-h-12 w-full border border-white/25 bg-[#111111] px-4 text-sm focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white">{labConcepts.map((item) => <option key={item.slug} value={item.slug}>{item.id} — {item.title} / {item.english}</option>)}</select>{comparisonOpen && <div className="flex justify-center overflow-hidden border border-white/20 bg-[#070707]"><iframe key={leftSlug + query} src={"/test/design-lab/" + leftSlug + query} title={"왼쪽 시안: " + leftSlug} className={cn("h-[760px] w-full bg-google-ink", narrow && "max-w-[390px]")} /></div>}<Link href={"/test/design-lab/" + leftSlug} className="mt-3 flex min-h-11 min-w-11 items-center text-xs text-google-muted underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white">전체 화면에서 보기 ↗</Link></div>
              <div className="min-w-0"><label htmlFor="compare-right" className="mb-2 block font-mono text-[10px] tracking-widest text-google-muted">오른쪽 시안</label><select id="compare-right" value={rightSlug} onChange={handleRightChange} className="mb-5 min-h-12 w-full border border-white/25 bg-[#111111] px-4 text-sm focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white">{labConcepts.map((item) => <option key={item.slug} value={item.slug}>{item.id} — {item.title} / {item.english}</option>)}</select>{comparisonOpen && <div className="flex justify-center overflow-hidden border border-white/20 bg-[#070707]"><iframe key={rightSlug + query} src={"/test/design-lab/" + rightSlug + query} title={"오른쪽 시안: " + rightSlug} className={cn("h-[760px] w-full bg-google-ink", narrow && "max-w-[390px]")} /></div>}<Link href={"/test/design-lab/" + rightSlug} className="mt-3 flex min-h-11 min-w-11 items-center text-xs text-google-muted underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white">전체 화면에서 보기 ↗</Link></div>
            </div>
            <p className="mt-4 text-xs leading-6 text-google-muted">각 화면에서 직접 스크롤하고 글을 펼칠 수 있습니다. 좁은 화면에서는 기기 폭에 맞춰 줄어듭니다. 화면 설정을 바꾸면 처음부터 다시 보여줍니다.</p>
          </section>
          <div className="mb-9 flex justify-between border-t border-white/25 pt-5 font-mono text-[10px] tracking-widest text-google-muted"><span>여덟 가지 시안</span><span>01 — 08</span></div>
          <section className="grid gap-x-12 gap-y-14 pb-16 md:grid-cols-2" aria-label="전체 시안">{labConcepts.map((concept) => <ConceptCard key={concept.slug} concept={concept} onCompare={handleCardCompare} />)}</section>
          <section className="grid gap-8 border-t border-white/25 py-10 md:grid-cols-[1fr_2fr]"><h2 className="font-brand text-[30px] italic">A note on the studies.</h2><div className="max-w-[750px] space-y-5 text-sm leading-8 text-google-muted"><p>「겁쟁이의 용기」와 실제 기술 글을 같은 조건에서 사용했습니다. 각 시안은 홈과 본문 발췌 화면을 갖고, 움직임을 끈 상태에서도 읽고 고를 수 있습니다.</p><p>독창성은 첫 화면의 장식만으로 결정되지 않습니다. 붓질이 글을 고르는 데 어떤 역할을 하는지, 글을 읽기 시작하면 어디까지 물러나는지 함께 봅니다.</p><Link href="/p/blog-app-router" className="inline-flex min-h-11 min-w-11 items-center text-google-paper underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-white">블로그를 다시 만들었던 기록 ↗</Link></div></section>
        </main>
        <footer className="mt-10 flex justify-between border-t border-white/25 pt-6 font-mono text-[10px] tracking-widest text-google-muted"><span>OU / ONLY CLEAR LATER</span><span>DESIGN RESEARCH, 2026</span></footer>
      </div>
    </div>
  );
};

export { LabGallery };
