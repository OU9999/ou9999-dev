"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { VisualGestureProps, VisualSystem } from "@/components/visual-lab/shared/visual-types";
import { cn } from "@/utils/tailwind-util";

const CapillarySurface = ({ motionEnabled, active = false, className }: VisualGestureProps) => {
  const grainId = useId();
  const reducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <svg className="absolute inset-0 h-full w-full opacity-[0.16]" preserveAspectRatio="none">
        <defs>
          <filter id={grainId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.66 0.31" numOctaves={3} stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer><feFuncA type="linear" slope={0.38} /></feComponentTransfer>
            <feBlend in="SourceGraphic" mode="multiply" />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter={"url(#" + grainId + ")"} fill="#889380" />
      </svg>
      <div className={cn("absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#74846E]/[0.07] blur-3xl", motionEnabled && !reducedMotion ? "transition-opacity duration-1000" : "transition-none", active ? "opacity-100" : "opacity-40")} />
      <div className="absolute inset-x-0 top-0 h-[2px] bg-[#F5F6F1]/80" />
    </div>
  );
};

const CapillaryMark = ({ motionEnabled, replayKey, active = false, className }: VisualGestureProps) => {
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;
  const presentationKey = String(replayKey) + (animate ? "-motion" : "-still");

  return (
    <motion.svg key={presentationKey} role="img" aria-label="OU" viewBox="0 0 168 100" className={cn("h-16 w-28 overflow-visible text-[#1B2A21]", className)} initial={animate ? { opacity: 0.55, scale: 0.96 } : false} animate={{ opacity: 1, scale: active ? 1.025 : 1 }} transition={{ duration: animate ? 1.3 : 0, ease: [0.22, 1, 0.36, 1] }}>
      <path fill="currentColor" fillRule="evenodd" d="M38 8C20 6 9 18 7 42C4 68 15 87 35 88C59 91 70 72 70 47C70 23 59 9 38 8ZM37 19C51 17 58 28 59 46C60 64 53 77 39 78C26 80 19 67 18 49C16 34 24 21 37 19Z" />
      <path fill="currentColor" d="M89 9C84 8 81 12 82 19L83 56C82 78 94 90 113 89C137 88 148 67 150 47L155 12C155 6 147 7 145 13L138 47C135 67 130 80 116 80C101 81 94 72 95 56L99 16C99 11 94 8 89 9Z" />
      <path fill="currentColor" d="M15 78C20 85 28 89 37 89C23 93 14 87 11 82ZM62 21C67 27 70 38 70 48L72 29L68 18Z" opacity="0.42" />
      <path d="M12 27C8 38 8 52 11 63M87 19L86 51M148 23L144 45" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.42" />
      <circle cx="159" cy="83" r="4.2" fill="currentColor" opacity="0.8" />
    </motion.svg>
  );
};

const CapillaryMaterial = ({ motionEnabled, replayKey, active = false, className }: VisualGestureProps) => {
  const [ready, setReady] = useState(false);
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion && ready;
  const presentationKey = String(replayKey) + (animate ? "-motion" : "-still");
  const handleMaterialReady = (): void => { setReady(true); };

  return (
    <div aria-hidden="true" data-visual-material="capillary" className={cn("pointer-events-none relative h-full w-full overflow-hidden [mask-image:linear-gradient(180deg,transparent,#000_18%,#000_82%,transparent)]", className)}>
      <motion.div key={"bloom" + presentationKey} initial={animate ? { opacity: 0.05, scaleX: 0.68, scaleY: 0.5, filter: "blur(6px)" } : false} animate={{ opacity: active ? 0.4 : 0.22, scaleX: active ? 1.06 : 1, scaleY: active ? 1.22 : 1.07, filter: "blur(3px)" }} transition={{ duration: animate ? 2.4 : 0, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0 mix-blend-multiply">
        <Image data-visual-bitmap src="/imgs/visual-lab/capillary-ink.webp" width={1536} height={512} alt="" loading="eager" onLoad={handleMaterialReady} className="h-full w-full object-cover" />
      </motion.div>
      <motion.div key={"pigment" + presentationKey} initial={animate ? { opacity: 0.1, scaleX: 0.82, scaleY: 0.72, filter: "blur(2px)" } : false} animate={{ opacity: 0.95, scaleX: active ? 1.02 : 1, scaleY: active ? 1.08 : 1, filter: "blur(0px)" }} transition={{ duration: animate ? 1.8 : 0, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0 mix-blend-multiply">
        <Image data-visual-bitmap src="/imgs/visual-lab/capillary-ink.webp" width={1536} height={512} alt="" loading="eager" onLoad={handleMaterialReady} className="h-full w-full object-cover" />
      </motion.div>
    </div>
  );
};

const capillarySystem: VisualSystem = {
  slug: "capillary",
  name: "스며쓴 기록",
  english: "Capillary",
  description: "차가운 종이에 잉크가 스며들듯, 획의 농도와 글자의 호흡이 함께 남는 기록.",
  material: "흡수지 · 번진 흑색 잉크 · 둥근 잉크 웅덩이",
  fontLabel: "Gowun Batang",
  fontClassName: "font-[family-name:var(--font-visual-gowun)]",
  surfaceClassName: "bg-[#E6E7E3] [color-scheme:light]",
  textClassName: "font-[family-name:var(--font-visual-gowun)] text-[#161B19]",
  mutedClassName: "font-[family-name:var(--font-visual-gowun)] text-[#566159]",
  headingClassName: "font-[family-name:var(--font-visual-gowun)] font-normal tracking-[-0.035em] text-[#18241D]",
  panelClassName: "rounded-[4px_22px_8px_18px] border border-[#AAB5A5]/60 bg-[#F1F3ED]/60 shadow-[inset_0_0_32px_#CDD4C538]",
  buttonClassName: "rounded-[44%_56%_47%_53%/58%_48%_52%_42%] bg-[#203026] font-semibold text-[#F1F3ED] shadow-[inset_0_0_9px_#060F0A55] transition-colors hover:bg-[#34483A] focus-visible:outline-[#203026] motion-reduce:transition-none",
  secondaryButtonClassName: "rounded-[48%_52%_44%_56%/43%_56%_44%_57%] border border-[#7A8A7A] bg-[#D9DED4]/70 text-[#203026] transition-colors hover:bg-[#C8D2C0] focus-visible:outline-[#203026] motion-reduce:transition-none",
  tagClassName: "rounded-[2px_9px_3px_7px] bg-[#BAC7B5]/55 text-[#263E2C] shadow-[inset_0_0_8px_#A9BCA63A]",
  ruleClassName: "h-[3px] rounded-full bg-[#455747]/35 [mask-image:linear-gradient(90deg,transparent,#000_3%,#000_96%,transparent)]",
  quoteClassName: "rounded-[8px_36px_13px_29px] bg-[#CBD4C9]/60 font-[family-name:var(--font-visual-gowun)] font-normal text-[#223027] shadow-[inset_0_0_20px_#AEBDA938]",
  codeClassName: "rounded-[3px_16px_3px_11px] border border-[#9BAA96] bg-[#D7DED2] text-[#22352A] shadow-[inset_0_0_18px_#B5C2AB40]",
  Surface: CapillarySurface,
  Mark: CapillaryMark,
  Material: CapillaryMaterial,
};

export { capillarySystem };
