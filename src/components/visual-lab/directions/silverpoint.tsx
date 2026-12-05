"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { VisualGestureProps, VisualSystem } from "@/components/visual-lab/shared/visual-types";
import { SilverpointFrame } from "@/components/visual-lab/directions/silverpoint-edges";
import { cn } from "@/utils/tailwind-util";

const pencilMonogram = "M79 21C58 5 26 14 20 41C13 69 31 87 55 78C81 68 91 30 74 21C59 14 36 29 33 49C29 70 43 84 65 78L95 33C89 52 82 76 98 79C116 83 127 61 138 31L126 68C119 91 146 87 157 62";

const SilverpointMark = ({ motionEnabled, replayKey, active = false, className }: VisualGestureProps) => {
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;

  return (
    <svg viewBox="0 0 180 100" fill="none" aria-hidden="true" className={cn("overflow-visible text-[#D0C7DC]", className)}>
      <path d="M11 88L166 86M16 92L161 90" stroke="currentColor" strokeWidth="0.45" opacity="0.45" />
      <motion.path key={replayKey + ":pencil:" + String(animate)} d={pencilMonogram} stroke="currentColor" strokeWidth={active ? 2.7 : 1.7} strokeLinecap="round" strokeLinejoin="round" initial={animate ? { pathLength: 0, opacity: 0.2 } : false} animate={{ pathLength: 1, opacity: active ? 1 : 0.8 }} transition={{ duration: animate ? 0.95 : 0, ease: "easeOut" }} />
      <path d="M78 23C57 7 25 16 20 43C15 68 33 85 56 77M96 32C90 52 84 76 99 77M128 71C120 89 144 84 156 62" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" opacity="0.38" />
      <path d="M8 19L15 14M11 23L18 18M152 19L159 15M154 23L161 19M158 89L167 85" stroke="currentColor" strokeWidth="0.6" opacity="0.55" />
    </svg>
  );
};

const SilverpointSurface = ({ className }: VisualGestureProps) => (
  <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
    <Image data-visual-bitmap src="/imgs/visual-lab/silver-frottage.webp" alt="" fill sizes="1200px" className="object-cover opacity-[0.045] mix-blend-screen" />
    <svg viewBox="0 0 1200 1600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-[#C8BDDA]/12"><path d="M35 29L1165 27M33 33L1167 31M37 1572L1167 1569" fill="none" stroke="currentColor" strokeWidth="0.65" /><path d="M25 30L28 1572M1172 28L1175 1570" fill="none" stroke="currentColor" strokeWidth="0.35" /></svg>
  </div>
);

const hatchLines = [
  "M80 83L174 23M104 87L199 20M130 87L224 24",
  "M208 87L307 21M235 91L332 20M261 88L356 24",
  "M340 88L437 23M368 90L461 24M392 88L486 26",
  "M477 89L571 27M503 89L596 24M528 91L622 27",
  "M609 90L706 24M637 90L732 26M664 89L756 27",
  "M745 88L838 27M771 88L864 23M797 90L892 26",
];

const SilverpointMaterial = ({ motionEnabled, replayKey, active = false, className }: VisualGestureProps) => {
  const [ready, setReady] = useState(false);
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;
  const handleLoad = (): void => { setReady(true); };

  return (
    <div data-visual-material="silverpoint" data-material="silverpoint" data-material-ready={ready} className={cn("relative isolate overflow-hidden border-y border-[#9A8DAA]/50 bg-[#34303F]", className)}>
      <motion.div key={replayKey + ":powder:" + String(animate)} initial={animate ? { opacity: 0 } : false} animate={{ opacity: ready ? active ? 1 : 0.65 : 0 }} transition={{ duration: animate ? 0.8 : 0, ease: "easeOut" }} className="absolute inset-0 mix-blend-screen">
        <Image data-visual-bitmap src="/imgs/visual-lab/silver-frottage.webp" alt="" fill sizes="900px" loading="eager" onLoad={handleLoad} className="object-cover" />
      </motion.div>
      <svg aria-hidden="true" viewBox="0 0 1000 112" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-[#D7CCEA]">
        <path d="M21 97L974 94M24 18V100M974 15V98" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
        {hatchLines.map((path, index) => <motion.path key={path + replayKey + String(animate)} d={path} fill="none" stroke="currentColor" strokeWidth={active ? 1.15 : 0.6} strokeLinecap="round" initial={animate ? { pathLength: 0, opacity: 0 } : false} animate={{ pathLength: ready || !animate ? 1 : 0, opacity: ready || !animate ? active ? 0.72 : 0.36 : 0 }} transition={{ duration: animate ? 0.35 : 0, delay: animate ? index * 0.07 : 0 }} />)}
        <path d="M39 27L46 23M42 31L49 27M949 83L957 78M953 88L961 83" stroke="currentColor" strokeWidth="0.7" opacity="0.5" />
      </svg>
    </div>
  );
};

const silverpointSystem: VisualSystem = {
  slug: "silverpoint",
  name: "연필로 남긴 자리",
  english: "Silverpoint",
  description: "선의 농도와 종이의 마찰로 기억되는 연필 기록.",
  material: "흑연 · 종이의 이빨 · 눌러 쓴 필기",
  fontLabel: "나눔손글씨 펜 / IBM Plex Sans KR",
  fontClassName: "font-[family-name:var(--font-visual-plex)]",
  surfaceClassName: "bg-[#2B2735] selection:bg-[#B6A6CC] selection:text-[#24202D]",
  textClassName: "text-[#E0D8E9]",
  mutedClassName: "text-[#B9ACC9]",
  headingClassName: "font-[family-name:var(--font-visual-pen)] [font-size-adjust:0.6] font-normal tracking-[-0.025em]",
  panelClassName: "border border-transparent bg-transparent",
  buttonClassName: "border border-transparent bg-transparent font-medium text-[#EEE5F4] hover:text-white focus-visible:outline-[#E2D5EE]",
  secondaryButtonClassName: "border border-transparent bg-transparent text-[#CBBBD8] hover:text-white focus-visible:outline-[#E2D5EE]",
  tagClassName: "border-b border-transparent bg-transparent font-[family-name:var(--font-visual-plex)] text-[#D7C8E5]",
  ruleClassName: "relative h-[8px]",
  quoteClassName: "border-l-2 border-transparent bg-transparent font-[family-name:var(--font-visual-plex)] text-[#E0D0EC]",
  codeClassName: "border border-transparent bg-transparent font-mono text-[#D9C8E8]",
  Surface: SilverpointSurface,
  Mark: SilverpointMark,
  Material: SilverpointMaterial,
  Frame: SilverpointFrame,
};

export { silverpointSystem };
