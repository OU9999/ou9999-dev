"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { VisualGestureProps, VisualSystem } from "@/components/visual-lab/shared/visual-types";
import { cn } from "@/utils/tailwind-util";

const ChiselSurface = ({ className }: VisualGestureProps) => {
  const grainId = useId();

  return (
    <svg aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full opacity-[0.15]", className)} preserveAspectRatio="none">
      <defs>
        <filter id={grainId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.35 0.72" numOctaves={2} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.22 0" />
        </filter>
      </defs>
      <rect width="100%" height="100%" filter={"url(#" + grainId + ")"} />
    </svg>
  );
};

const ChiselMark = ({ motionEnabled, replayKey, active = false, className }: VisualGestureProps) => {
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;
  const presentationKey = String(replayKey) + (animate ? "-motion" : "-still");

  return (
    <motion.svg key={presentationKey} role="img" aria-label="OU" viewBox="0 0 168 100" className={cn("h-16 w-28 text-[#F1F1F1]", className)} initial={animate ? { y: -5, scaleY: 0.82 } : false} animate={{ y: 0, scaleY: active ? 0.96 : 1 }} transition={{ duration: animate ? 0.25 : 0, ease: [0.12, 0.82, 0.24, 1] }}>
      <path fill="currentColor" fillRule="evenodd" d="M9 8L63 6L68 11L66 82L62 86L9 86L6 79L7 12ZM27 26L25 66L47 65L48 25Z" />
      <path fill="currentColor" d="M83 8L103 7L101 63L126 64L128 7L150 8L148 80L141 86L87 85L81 79Z" />
      <path fill="#101111" d="M43 5L50 5L49 30L42 30ZM21 64L29 64L28 88L20 88ZM101 58L126 57L126 65L100 65ZM140 6L142 33L145 7ZM13 75L32 78L12 79Z" />
      <path fill="currentColor" d="M154 76L164 75L163 87L153 88Z" />
    </motion.svg>
  );
};

const ChiselMaterial = ({ motionEnabled, replayKey, active = false, className }: VisualGestureProps) => {
  const [ready, setReady] = useState(false);
  const reducedMotion = useReducedMotion();
  const clipId = useId();
  const animate = motionEnabled && !reducedMotion && ready;
  const presentationKey = String(replayKey) + (animate ? "-motion" : "-still");
  const handleMaterialReady = (): void => { setReady(true); };

  return (
    <svg key={presentationKey} aria-hidden="true" data-visual-material="chisel" viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice" className={cn("pointer-events-none h-full w-full overflow-hidden", className)}>
      <defs>
        <clipPath id={clipId + "-top"}><path d="M0 0H560L800 800H0Z" /></clipPath>
        <clipPath id={clipId + "-middle"}><path d="M560 0H1050L960 800H800Z" /></clipPath>
        <clipPath id={clipId + "-bottom"}><path d="M1050 0H1600V800H960Z" /></clipPath>
      </defs>
      <motion.g clipPath={"url(#" + clipId + "-top)"} initial={animate ? { x: -22, y: -6, opacity: 0 } : false} animate={{ x: active ? -4 : 0, y: 0, opacity: 1 }} transition={{ duration: animate ? 0.26 : 0, ease: [0.16, 1, 0.3, 1] }}>
        <image data-visual-bitmap href="/imgs/visual-lab/chisel-chalk.webp" x={0} y={0} width={1600} height={800} preserveAspectRatio="xMidYMid meet" onLoad={handleMaterialReady} />
      </motion.g>
      <motion.g clipPath={"url(#" + clipId + "-middle)"} initial={animate ? { x: 18, y: -3, opacity: 0 } : false} animate={{ x: active ? 4 : 0, y: 0, opacity: 1 }} transition={{ duration: animate ? 0.26 : 0, delay: animate ? 0.1 : 0, ease: [0.16, 1, 0.3, 1] }}>
        <image data-visual-bitmap href="/imgs/visual-lab/chisel-chalk.webp" x={0} y={0} width={1600} height={800} preserveAspectRatio="xMidYMid meet" onLoad={handleMaterialReady} />
      </motion.g>
      <motion.g clipPath={"url(#" + clipId + "-bottom)"} initial={animate ? { x: -14, y: -2, opacity: 0 } : false} animate={{ x: active ? -2 : 0, y: 0, opacity: 1 }} transition={{ duration: animate ? 0.22 : 0, delay: animate ? 0.2 : 0, ease: [0.16, 1, 0.3, 1] }}>
        <image data-visual-bitmap href="/imgs/visual-lab/chisel-chalk.webp" x={0} y={0} width={1600} height={800} preserveAspectRatio="xMidYMid meet" onLoad={handleMaterialReady} />
      </motion.g>
    </svg>
  );
};

const chiselSystem: VisualSystem = {
  slug: "chisel",
  name: "깎아낸 획",
  english: "Chisel",
  description: "납작한 붓이 남긴 검정과 흰 면. 단어와 조작을 조각처럼 또렷하게 드러내는 기록.",
  material: "검정 인쇄면 · 백색 초크 · 잘라 낸 음각",
  fontLabel: "Black Han Sans / IBM Plex Sans KR",
  fontClassName: "font-[family-name:var(--font-visual-black)]",
  surfaceClassName: "bg-[#101111] [color-scheme:dark]",
  textClassName: "font-[family-name:var(--font-visual-plex)] text-[#F1F1F1]",
  mutedClassName: "font-[family-name:var(--font-visual-plex)] font-medium text-[#ACACAC]",
  headingClassName: "font-[family-name:var(--font-visual-black)] font-normal tracking-[-0.025em] text-[#F5F5F5]",
  panelClassName: "rounded-none border-2 border-[#E6E6E6] bg-[#181818] shadow-[5px_5px_0_#525252]",
  buttonClassName: "rounded-none border-2 border-[#F2F2F2] bg-[#F2F2F2] font-[family-name:var(--font-visual-black)] font-normal tracking-[0.015em] text-[#101111] shadow-[4px_4px_0_#6E6E6E] transition-[background-color,box-shadow] hover:bg-[#C7C7C7] hover:shadow-[2px_2px_0_#6E6E6E] focus-visible:outline-[#F5F5F5] motion-reduce:transition-none",
  secondaryButtonClassName: "rounded-none border-2 border-[#D1D1D1] bg-[#232323] font-[family-name:var(--font-visual-black)] font-normal text-[#F1F1F1] shadow-[3px_3px_0_#606060] hover:bg-[#3B3B3B] focus-visible:outline-[#F5F5F5]",
  tagClassName: "rounded-none bg-[#D5D5D5] font-[family-name:var(--font-visual-black)] font-normal tracking-[0.02em] text-[#161616] [clip-path:polygon(0_0,100%_0,100%_78%,92%_100%,0_100%)]",
  ruleClassName: "h-[8px] bg-[repeating-linear-gradient(90deg,#E0E0E0_0px,#E0E0E0_46px,transparent_46px,transparent_51px)]",
  quoteClassName: "rounded-none border-y-[6px] border-[#D2D2D2] bg-[#E6E6E6] font-[family-name:var(--font-visual-black)] font-normal tracking-[-0.015em] text-[#171717] [clip-path:polygon(0_0,98%_0,100%_8%,100%_100%,2%_100%,0_92%)]",
  codeClassName: "rounded-none border-2 border-[#CBCBCB] bg-[#E6E6E6] text-[#1D1D1D] shadow-[6px_6px_0_#595959]",
  Surface: ChiselSurface,
  Mark: ChiselMark,
  Material: ChiselMaterial,
};

export { chiselSystem };
