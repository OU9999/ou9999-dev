"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useVisualReducedMotion } from "@/components/visual-lab/shared/visual-motion";
import { courageExcerpt, courageQuote, labPosts } from "@/components/design-lab/lab-data";
import { VisualEdge } from "@/components/visual-lab/shared/visual-edge";
import type { VisualBoardProps } from "@/components/visual-lab/shared/visual-types";
import { cn } from "@/utils/tailwind-util";

const interactionClassName = "min-h-12 min-w-12 px-5 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-current";

const VisualBoard = ({ system, mode, motionEnabled, replayKey, onRead, onHome }: VisualBoardProps) => {
  const [active, setActive] = useState(false);
  const [technical, setTechnical] = useState(false);
  const reducedMotion = useVisualReducedMotion();
  const animate = motionEnabled && reducedMotion === false;
  const post = technical ? labPosts.find((item) => item.id === "router")! : labPosts[0];
  const { Surface, Mark, Material } = system;
  const frameClassName = system.Frame ? "relative isolate" : undefined;
  const frameProps = { system, motionEnabled: animate, replayKey, active };
  const handleTouch = (): void => { setActive((value) => !value); };
  const handleEssay = (): void => { setTechnical(false); };
  const handleTechnical = (): void => { setTechnical(true); };

  return (
    <div data-visual-system={system.slug} data-visual-mode={mode} data-material-contact={active ? "pressed" : "released"} className={cn("@container relative isolate min-h-full overflow-hidden", system.surfaceClassName, system.fontClassName, system.textClassName)}>
      <Surface motionEnabled={animate} replayKey={replayKey} active={active} className="pointer-events-none absolute inset-0 z-0" />
      <div data-visual-wireframe className="relative z-10 mx-auto max-w-[1120px] px-6 pb-12 pt-5 sm:px-9">
        <header data-landmark="header" className="flex h-[104px] items-center justify-between gap-5">
          <button type="button" data-visual-mark onClick={onHome} aria-label={system.name + " 홈"} className="flex h-20 w-24 shrink-0 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-current"><Mark motionEnabled={animate} replayKey={replayKey} active={active} className="h-16 w-24" /></button>
          <div className="text-right"><span className={cn("block text-base", system.headingClassName)}>오유진의 기록</span><span className={cn("mt-2 block text-xs", system.mutedClassName)}>ONLY CLEAR LATER / 2026</span></div>
        </header>
        <div data-landmark="rule" className="flex h-6 items-center"><div className={cn("w-full", system.ruleClassName, frameClassName)}><VisualEdge {...frameProps} kind="rule" /></div></div>

        {mode === "specimen" && <main>
          <section data-landmark="title" className="flex h-[clamp(126px,21cqw,204px)] flex-col justify-center">
            <p className={cn("mb-3 text-xs", system.mutedClassName)}>회고와 기술, 같은 사람의 글</p>
            <h1 data-fixed-type="title" className={cn("text-[clamp(24px,5.7cqw,60px)] leading-[1.24]", system.headingClassName)}><span className="block">만들고 나서야</span><span className="block">보이기 시작한 것들.</span></h1>
          </section>
          <section data-landmark="material" aria-label={system.name + " 재료 표본"} className="relative my-6 h-28"><Material motionEnabled={animate} replayKey={replayKey} active={active} className="h-full w-full" /></section>
          <section data-landmark="type-sample" className="grid grid-cols-[1fr_1fr] gap-5 py-5">
            <div className="min-w-0"><p className={cn("text-[clamp(22px,4.5cqw,42px)] leading-[1.2]", system.headingClassName)}>Aa / 가 나 다</p><p data-visual-font-label className={cn("mt-3 text-xs leading-5", system.mutedClassName)}>{system.fontLabel}</p></div>
            <p className="break-keep text-[15px] leading-7">개발을 하며 만난 문제와 그 뒤에 남은 생각을 씁니다.</p>
          </section>
          <section data-landmark="components" className={cn("mt-3 p-5", system.panelClassName, frameClassName)}>
            <VisualEdge {...frameProps} kind="panel" />
            <div className="flex flex-wrap items-center gap-3"><span className={cn("inline-flex h-8 items-center px-3 text-xs", system.tagClassName, frameClassName)}><VisualEdge {...frameProps} kind="tag" />회고</span><span className={cn("inline-flex h-8 items-center px-3 text-xs", system.tagClassName, frameClassName)}><VisualEdge {...frameProps} kind="tag" />기술</span><time className={cn("ml-auto text-xs", system.mutedClassName)}>2026.07.18</time></div>
            <h2 className={cn("mt-5 text-[28px] leading-[1.4]", system.headingClassName)}>겁쟁이의 용기</h2>
            <p className={cn("mt-2 text-sm leading-7", system.mutedClassName)}>개발 뒤에 미뤄 둔 나를 돌아보기</p>
            <div className="mt-5 flex flex-wrap gap-3"><button type="button" onClick={onRead} className={cn(interactionClassName, system.buttonClassName, frameClassName)}><VisualEdge {...frameProps} kind="primary" />글 펼치기 ↗</button><button type="button" onClick={handleTouch} aria-pressed={active} className={cn(interactionClassName, system.secondaryButtonClassName, frameClassName)}><VisualEdge {...frameProps} kind="secondary" />{active ? "손 떼기" : "재료에 닿기"}</button></div>
          </section>
          <section data-landmark="quote-code" className="mt-6 grid gap-5 @[600px]:grid-cols-2"><blockquote className={cn("p-5 text-lg leading-8", system.quoteClassName, frameClassName)}><VisualEdge {...frameProps} kind="quote" />“그중에서도 선명하게 보인 것은 나를 드러내는 일이었다.”</blockquote><div className={cn("flex min-w-0 flex-col justify-center p-5", system.codeClassName, frameClassName)}><VisualEdge {...frameProps} kind="code" /><span className="mb-3 text-xs opacity-65">문자와 기호 표본</span><code className="break-all text-sm leading-7">const note = &quot;이해&quot;;</code></div></section>
        </main>}

        {mode === "home" && <main>
          <section data-landmark="title" className="flex h-[clamp(126px,21cqw,204px)] flex-col justify-center"><p className={cn("mb-3 text-xs", system.mutedClassName)}>회고와 기술, 같은 사람의 글</p><h1 data-fixed-type="title" className={cn("text-[clamp(24px,5.7cqw,60px)] leading-[1.24]", system.headingClassName)}><span className="block">만들고 나서야</span><span className="block">보이기 시작한 것들.</span></h1></section>
          <section data-landmark="material" aria-label={system.name + " 재료"} className="relative my-6 h-28"><Material motionEnabled={animate} replayKey={replayKey} active={active} className="h-full w-full" /></section>
          <div data-landmark="home-controls" className="mb-6 flex flex-wrap items-center gap-3"><button type="button" onClick={handleEssay} aria-pressed={!technical} className={cn(interactionClassName, !technical ? system.buttonClassName : system.secondaryButtonClassName, frameClassName)}><VisualEdge {...frameProps} kind={technical ? "secondary" : "primary"} />회고</button><button type="button" onClick={handleTechnical} aria-pressed={technical} className={cn(interactionClassName, technical ? system.buttonClassName : system.secondaryButtonClassName, frameClassName)}><VisualEdge {...frameProps} kind={technical ? "primary" : "secondary"} />기술</button><button type="button" onClick={handleTouch} aria-pressed={active} className={cn("ml-auto", interactionClassName, system.secondaryButtonClassName, frameClassName)}><VisualEdge {...frameProps} kind="secondary" />{active ? "손 떼기" : "재료에 닿기"}</button></div>
          <article data-landmark="post" className={cn("p-5 sm:p-7", system.panelClassName, frameClassName)}>
            <VisualEdge {...frameProps} kind="panel" />
            <Image src={post.image} width={1600} height={900} alt={post.title + " 대표 이미지"} className="aspect-[16/9] w-full object-cover" />
            <div className="mt-6 flex items-center justify-between gap-4"><span className={cn("inline-flex h-8 items-center px-3 text-xs", system.tagClassName, frameClassName)}><VisualEdge {...frameProps} kind="tag" />{post.kind}</span><time className={cn("text-xs", system.mutedClassName)}>{post.date}</time></div>
            <h2 className={cn("mt-5 break-keep text-[clamp(28px,4.5cqw,42px)] leading-[1.4]", system.headingClassName)}>{post.title}</h2>
            <p className={cn("mt-3 text-base leading-8", system.mutedClassName)}>{post.description}</p>
            {technical ? <Link href={post.url} className={cn("mt-6 inline-flex items-center", interactionClassName, system.buttonClassName, frameClassName)}><VisualEdge {...frameProps} kind="primary" />원문 읽기 ↗</Link> : <button type="button" onClick={onRead} className={cn("mt-6", interactionClassName, system.buttonClassName, frameClassName)}><VisualEdge {...frameProps} kind="primary" />글 펼치기 ↗</button>}
          </article>
          <section data-landmark="archive" className="mt-9"><h2 className={cn("mb-3 text-xl", system.headingClassName)}>지난 기록</h2>{labPosts.slice(1, 4).map((item) => <div key={item.id}><div className="flex h-4 items-center"><div className={cn("w-full", system.ruleClassName, frameClassName)}><VisualEdge {...frameProps} kind="rule" /></div></div><Link href={item.url} className="flex min-h-20 items-center justify-between gap-5 py-4 text-sm leading-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-current"><span>{item.title}</span><span aria-hidden="true">↗</span></Link></div>)}</section>
        </main>}

        {mode === "reading" && <main>
          <section data-landmark="title" className="flex h-[clamp(160px,21cqw,230px)] flex-col justify-center"><p className={cn("mb-4 text-xs", system.mutedClassName)}>회고 / 2026.07.18 / 원문 발췌</p><h1 data-fixed-type="title" className={cn("text-[clamp(30px,5.7cqw,60px)] leading-[1.24]", system.headingClassName)}>겁쟁이의 용기</h1><p className={cn("mt-5 text-sm leading-7", system.mutedClassName)}>개발 뒤에 미뤄 둔 나를 돌아보기</p></section>
          <section data-landmark="material" aria-label={system.name + " 재료"} className="relative mb-9 mt-4 h-16 opacity-65"><Material motionEnabled={animate} replayKey={replayKey} active={active} className="h-full w-full" /></section>
          <article data-landmark="reading" className="mx-auto max-w-[650px]"><h2 className={cn("mb-8 text-[26px] leading-[1.4]", system.headingClassName)}>개발 뒤에 미뤄 둔 일</h2><div className="space-y-7 text-[17px] leading-[1.95]">{courageExcerpt.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><blockquote className={cn("my-10 p-6 text-[24px] leading-[1.6]", system.quoteClassName, frameClassName)}><VisualEdge {...frameProps} kind="quote" />{courageQuote}</blockquote><p className={cn("text-xs leading-6", system.mutedClassName)}>「겁쟁이의 용기」 본문 일부와 원문 인용.</p><Link href="/p/courage" className={cn("mt-7 inline-flex items-center", interactionClassName, system.buttonClassName, frameClassName)}><VisualEdge {...frameProps} kind="primary" />원문 이어 읽기 ↗</Link><button type="button" onClick={onHome} className={cn("ml-3 mt-7", interactionClassName, system.secondaryButtonClassName, frameClassName)}><VisualEdge {...frameProps} kind="secondary" />기록으로 ←</button></article>
        </main>}

        <div className="mt-10 flex h-4 items-center"><div className={cn("w-full", system.ruleClassName, frameClassName)}><VisualEdge {...frameProps} kind="rule" /></div></div>
        <footer data-landmark="footer" className={cn("flex flex-wrap justify-between gap-4 py-6 text-xs", system.mutedClassName)}><span>OU / ONLY CLEAR LATER</span><span>2026 — 글과 기록</span></footer>
      </div>
    </div>
  );
};

export { VisualBoard };
