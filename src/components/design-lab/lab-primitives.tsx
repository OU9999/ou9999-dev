"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { courageExcerpt } from "@/components/design-lab/lab-data";
import type { LabPost } from "@/components/design-lab/lab-types";
import { cn } from "@/utils/tailwind-util";

interface BrushProps {
  className?: string;
  vertical?: boolean;
  motionEnabled?: boolean;
  replayKey?: number;
  variant?: "sweep" | "dry" | "arc";
}

const Brush = ({ className, vertical = false, motionEnabled = true, replayKey = 0, variant = "sweep" }: BrushProps) => {
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;
  const [imageReady, setImageReady] = useState(false);
  const handleImageLoad = (): void => { setImageReady(true); };

  if (variant === "arc") {
    return (
      <motion.svg key={replayKey + ":" + String(animate)} viewBox="0 0 480 140" fill="none" aria-hidden="true" className={cn("pointer-events-none text-google-paper", className)}>
        <motion.path d="M15 113C68 62 144 24 232 25C327 25 392 54 463 101" stroke="currentColor" strokeWidth="15" strokeLinecap="butt" initial={animate ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={{ duration: animate ? 1.1 : 0, ease: [0.22, 1, 0.36, 1] }} />
        <path d="M26 124C94 66 161 36 241 35C325 36 394 62 450 103" stroke="currentColor" strokeWidth="2" opacity="0.4" />
      </motion.svg>
    );
  }

  return (
    <motion.div key={replayKey + ":" + String(animate)} aria-hidden="true" className={cn("pointer-events-none motion-reduce:[clip-path:inset(0_0_0_0)]!", className)} initial={animate ? { clipPath: vertical ? "inset(0 0 100% 0)" : "inset(0 100% 0 0)" } : false} animate={{ clipPath: imageReady || !animate ? "inset(0 0 0 0)" : vertical ? "inset(0 0 100% 0)" : "inset(0 100% 0 0)" }} transition={{ duration: animate ? variant === "dry" ? 0.8 : 1.3 : 0, ease: [0.22, 1, 0.36, 1] }}>
      <Image src={vertical ? "/imgs/about/about-brush-left.png" : "/imgs/header/home-brush-hard-chalk-steel-v1.png"} width={vertical ? 620 : 1600} height={vertical ? 911 : 400} alt="" loading="eager" onLoad={handleImageLoad} className={cn("h-full w-full object-contain", variant === "dry" && "opacity-65")} />
    </motion.div>
  );
};

interface ReadingExcerptProps { className?: string; }
const ReadingExcerpt = ({ className }: ReadingExcerptProps) => (
  <div className={cn("space-y-7 text-[17px] leading-[1.95] text-google-paper/90", className)}>
    <h2 className="mb-9 text-[25px] font-semibold tracking-tight text-google-paper">개발 뒤에 미뤄 둔 일</h2>
    {courageExcerpt.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    <p className="pt-6 font-mono text-[11px] tracking-wider text-google-muted">「겁쟁이의 용기」 본문 일부 · 2026.07.18</p>
    <Link href="/p/courage" className="inline-flex min-h-11 items-center gap-5 text-sm text-google-paper underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white">원문 이어 읽기 <span aria-hidden="true">↗</span></Link>
  </div>
);

interface PostImageProps { post: LabPost; className?: string; }
const PostImage = ({ post, className }: PostImageProps) => <Image src={post.image} width={1600} height={900} alt={post.title + " 대표 이미지"} className={cn("aspect-video w-full object-cover", className)} />;

interface LabWordmarkProps { className?: string; }
const LabWordmark = ({ className }: LabWordmarkProps) => <span className={cn("font-brand text-[42px] leading-none tracking-[-0.08em]", className)}>ou<span className="pl-1 text-[0.4em]">.</span></span>;

export { Brush, ReadingExcerpt, PostImage, LabWordmark };
