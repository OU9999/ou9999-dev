"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { VisualGestureProps, VisualSystem } from "@/components/visual-lab/shared/visual-types";
import { cn } from "@/utils/tailwind-util";

const plateMark = "M18 9H64L78 23V70L64 84H18L4 70V23ZM28 27L23 32V61L28 66H54L59 61V32L54 27ZM86 9H105V59L113 67H132L140 59V9H159V69L143 85H102L86 69Z";

const OverprintMark = ({ motionEnabled, replayKey, active = false, className }: VisualGestureProps) => {
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;

  return (
    <svg viewBox="0 0 172 100" fill="none" aria-hidden="true" className={cn("overflow-visible", className)}>
      <motion.path key={replayKey + ":plate:" + String(animate)} d={plateMark} fill="#9BA6CD" fillRule="evenodd" initial={animate ? { x: -9, y: 6 } : false} animate={{ x: active ? 0 : -3, y: active ? 0 : 3 }} transition={{ duration: animate ? 0.72 : 0, ease: [0.22, 1, 0.36, 1] }} className="motion-reduce:!transform-none" />
      <path d={plateMark} fill="#EEF0DD" fillRule="evenodd" />
      <path d="M164 5V19M157 12H171M164 80V94M157 87H171M4 94H147" stroke="#EEF0DD" strokeWidth="0.8" opacity="0.7" />
      <motion.path key={replayKey + ":key:" + String(animate)} d="M164 8V16M160 12H168" stroke="#21276B" strokeWidth="1.2" initial={false} animate={{ x: active ? 0 : -3, y: active ? 0 : 3 }} transition={{ duration: animate ? 0.72 : 0 }} />
    </svg>
  );
};

const OverprintSurface = ({ className }: VisualGestureProps) => (
  <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
    <Image data-visual-bitmap src="/imgs/visual-lab/carbon-overprint.webp" alt="" fill sizes="1200px" className="object-cover opacity-[0.035] mix-blend-screen" />
    <svg viewBox="0 0 1200 1600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-[#DCE3EC]/12">
      <path d="M18 58H88M53 23V93M1112 58H1182M1147 23V93M18 1542H88M53 1507V1577M1112 1542H1182M1147 1507V1577" fill="none" stroke="currentColor" strokeWidth="0.8" />
      <path d="M20 116L1180 113M19 1486L1180 1490" fill="none" stroke="currentColor" strokeWidth="0.45" />
    </svg>
  </div>
);

const OverprintMaterial = ({ motionEnabled, replayKey, active = false, className }: VisualGestureProps) => {
  const [ready, setReady] = useState(false);
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;
  const handleLoad = (): void => { setReady(true); };

  return (
    <div data-visual-material="overprint" data-material="overprint" data-material-ready={ready} className={cn("relative isolate overflow-hidden border-2 border-[#EDF0DD] bg-[#E7EBDC]", className)}>
      <div className="absolute inset-x-2 top-1 z-20 flex justify-between font-mono text-[8px] text-[#1C2567]/75"><span>PLATE 01 / INK</span><span>02 / PRESS</span></div>
      <motion.div key={replayKey + ":underprint:" + String(animate)} className="absolute inset-0 mix-blend-multiply motion-reduce:!transform-none" initial={animate ? { x: -12, y: 7, opacity: 0.35 } : false} animate={{ x: ready ? active ? 0 : -4 : -12, y: ready ? active ? 0 : 3 : 7, opacity: ready ? active ? 0.9 : 0.55 : 0.35 }} transition={{ duration: animate ? 0.85 : 0, ease: [0.22, 1, 0.36, 1] }}>
        <Image data-visual-bitmap src="/imgs/visual-lab/carbon-overprint.webp" alt="" fill sizes="900px" loading="eager" onLoad={handleLoad} className="object-cover" />
      </motion.div>
      <motion.div key={replayKey + ":overprint:" + String(animate)} className="absolute inset-0 mix-blend-multiply motion-reduce:!transform-none" initial={animate ? { x: 11, y: -5, opacity: 0.45 } : false} animate={{ x: ready ? active ? 0 : 4 : 11, y: ready ? active ? 0 : -2 : -5, opacity: ready ? active ? 1 : 0.8 : 0.45 }} transition={{ duration: animate ? 0.9 : 0, ease: [0.22, 1, 0.36, 1] }}>
        <Image data-visual-bitmap src="/imgs/visual-lab/carbon-overprint.webp" alt="" fill sizes="900px" loading="eager" onLoad={handleLoad} className="object-cover" />
      </motion.div>
      <svg viewBox="0 0 1000 112" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-10 h-full w-full" aria-hidden="true"><path d="M20 28V48M10 38H30M980 64V84M970 74H990" stroke="#1C2567" strokeWidth="0.8" opacity="0.65" /><path d="M20 38H980" stroke="#1C2567" strokeWidth="0.4" strokeDasharray="2 13" opacity="0.22" /></svg>
    </div>
  );
};

const overprintSystem: VisualSystem = {
  slug: "overprint",
  name: "겹쳐 찍는 기록",
  english: "Carbon overprint",
  description: "두 장의 인쇄판이 맞물리며 선명해지는 청색 기록물.",
  material: "인디고 잉크 · 종이의 압력 · 두 번의 인쇄",
  fontLabel: "IBM Plex Sans KR",
  fontClassName: "font-[family-name:var(--font-visual-plex)]",
  surfaceClassName: "bg-[#202768] selection:bg-[#E7EBDC] selection:text-[#18205B]",
  textClassName: "text-[#EEF0E4]",
  mutedClassName: "text-[#C5CDE2]",
  headingClassName: "font-[family-name:var(--font-visual-plex)] font-semibold tracking-[-0.055em]",
  panelClassName: "relative border border-[#A5C8D0] bg-[#202768]/20 shadow-[inset_0_0_0_4px_#202768,inset_0_0_0_5px_#8697BC66]",
  buttonClassName: "relative border border-[#EEF0DD] bg-transparent font-medium text-[#EEF0DD] before:pointer-events-none before:absolute before:-inset-[3px] before:translate-x-[2px] before:translate-y-[2px] before:border before:border-[#8EB6C4]/65 before:content-[''] hover:bg-[#42518A] active:bg-[#7181AA] focus-visible:outline-[#EEF0DD]",
  secondaryButtonClassName: "border-b-2 border-dotted border-[#B4CED8] bg-transparent text-[#D8E5E7] hover:border-solid hover:bg-[#303D7B] focus-visible:outline-[#EEF0DD]",
  tagClassName: "border-y border-[#A5C8D0] bg-transparent font-medium uppercase tracking-[0.1em] text-[#D8E9E7] shadow-[2px_1px_0_#6A80B270]",
  ruleClassName: "border-t-[3px] border-double border-[#DDE2D8]",
  quoteClassName: "border-l-[6px] border-[#EEF0DD] bg-[#121B53] font-medium text-[#EEF0DD]",
  codeClassName: "border border-dashed border-[#91B5C3] bg-[#18205B]/45 font-mono text-[#E0E8DB] shadow-[inset_0_0_0_4px_#202768]",
  Surface: OverprintSurface,
  Mark: OverprintMark,
  Material: OverprintMaterial,
};

export { overprintSystem };
