"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { VisualFrameProps } from "@/components/visual-lab/shared/visual-types";
import { cn } from "@/utils/tailwind-util";

interface PencilGeometry {
  viewBox: string;
  lines: string[];
  repairs: string[];
  hatches: string[];
  erasures: string[];
}

const pencilGeometry: Record<VisualFrameProps["kind"], PencilGeometry> = {
  panel: {
    viewBox: "0 0 1000 300",
    lines: ["M15 21C177 12 351 19 505 15S807 12 977 21", "M18 28C14 92 13 167 23 244", "M983 82C978 153 986 217 976 278", "M28 281C226 289 390 279 592 286S803 281 968 284"],
    repairs: ["M22 24C198 16 341 22 456 19M741 17L969 24", "M22 110L25 222M980 153L979 258", "M149 286C346 290 516 282 711 290"],
    hatches: ["M34 271L49 262M43 277L62 264M53 280L74 267", "M903 27L918 17M916 29L933 18M929 30L947 20", "M964 248L979 238M963 259L978 248M961 270L976 260"],
    erasures: ["M642 4L621 36", "M4 252L41 251", "M822 267L811 299"],
  },
  primary: {
    viewBox: "0 0 240 100",
    lines: ["M122 10C179 6 228 22 226 51C233 79 184 94 119 90C57 96 15 81 18 52C13 23 61 9 108 12", "M25 58C21 81 73 92 120 87"],
    repairs: ["M27 40C39 17 81 11 118 15", "M152 14C193 15 228 31 220 58M126 94C167 96 202 83 216 73"],
    hatches: ["M157 84L172 74M168 88L187 74M181 89L199 76", "M28 63L37 57M30 72L43 63M35 79L49 69"],
    erasures: ["M61 3L65 22", "M213 64L236 67"],
  },
  secondary: {
    viewBox: "0 0 240 100",
    lines: ["M15 79C48 75 82 78 118 80M139 80C169 76 193 80 222 75"],
    repairs: ["M28 84L89 82M160 83L218 80", "M14 26L24 19"],
    hatches: ["M201 76L211 68M210 79L221 70"],
    erasures: ["M95 69L102 91"],
  },
  tag: {
    viewBox: "0 0 180 80",
    lines: ["M17 65C57 61 102 67 158 62", "M13 31L21 23L28 28"],
    repairs: ["M40 69L112 66"],
    hatches: ["M133 62L141 55M143 63L152 56"],
    erasures: ["M114 53L120 75"],
  },
  quote: {
    viewBox: "0 0 1000 300",
    lines: ["M28 22C11 41 17 87 14 123M16 170C14 207 15 252 30 279", "M35 18C131 11 241 18 346 14", "M591 283C709 289 834 280 964 286"],
    repairs: ["M23 41L22 111M24 189L26 263", "M53 23L281 21M717 289L947 291"],
    hatches: ["M31 265L46 254M35 275L55 261M47 278L67 264", "M903 283L920 271M916 286L935 273"],
    erasures: ["M176 3L167 31", "M806 272L816 299"],
  },
  code: {
    viewBox: "0 0 1000 300",
    lines: ["M20 20C205 10 414 18 604 15M687 16C782 13 878 18 971 15", "M20 25L24 248", "M29 281C303 286 584 278 952 284"],
    repairs: ["M28 27L31 190", "M99 24L565 21M727 21L953 22", "M463 287L938 290"],
    hatches: ["M932 25L948 15M944 28L961 17M954 31L972 20", "M34 263L47 253M38 274L56 260"],
    erasures: ["M360 4L351 33", "M5 205L42 206", "M706 271L695 299"],
  },
  rule: {
    viewBox: "0 0 1000 24",
    lines: ["M4 11C152 8 313 13 474 10M512 10C679 13 841 7 996 11"],
    repairs: ["M178 15C333 12 417 16 563 14M798 14L970 15"],
    hatches: ["M859 13L871 7M868 16L881 9"],
    erasures: ["M673 2L668 23"],
  },
};

const SilverpointFrame = ({ kind, motionEnabled, replayKey, active = false, className }: VisualFrameProps) => {
  const maskId = useId();
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;
  const geometry = pencilGeometry[kind];
  const presentationKey = kind + ":" + replayKey + ":" + String(animate);

  return (
    <svg key={presentationKey} data-native-frame={kind} data-native-pressure={active ? "pressed" : "released"} viewBox={geometry.viewBox} preserveAspectRatio="none" fill="none" aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full overflow-visible text-[#DDD0E8]", className)}>
      <defs><mask id={maskId} maskUnits="objectBoundingBox" x="0" y="0" width="1" height="1"><rect x="-1000" y="-1000" width="4000" height="3000" fill="white" />{geometry.erasures.map((path) => <path key={path} d={path} stroke="black" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />)}</mask></defs>
      <g mask={"url(#" + maskId + ")"}>
        {geometry.lines.map((path, index) => <motion.path key={path} d={path} stroke="currentColor" strokeWidth={active ? 1.65 : kind === "primary" ? 1.35 : 1.05} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" initial={animate ? { pathLength: 0, opacity: 0.25 } : false} animate={{ pathLength: 1, opacity: active ? 0.95 : 0.68 }} transition={{ duration: animate ? 0.38 : 0, delay: animate ? index * 0.035 : 0, ease: "easeOut" }} />)}
      </g>
      {geometry.repairs.map((path, index) => <motion.path key={path} d={path} stroke="currentColor" strokeWidth={active ? 0.95 : 0.65} strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={animate ? { pathLength: 0, opacity: 0 } : false} animate={{ pathLength: 1, opacity: active ? 0.7 : 0.35 }} transition={{ duration: animate ? 0.27 : 0, delay: animate ? 0.16 + index * 0.04 : 0, ease: "easeOut" }} />)}
      {geometry.hatches.map((path, index) => <motion.path key={path} d={path} stroke="currentColor" strokeWidth={active ? 1.1 : 0.65} strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={animate ? { pathLength: 0, opacity: 0 } : false} animate={{ pathLength: 1, opacity: active ? 0.82 : 0.22 }} transition={{ duration: animate ? 0.25 : 0, delay: animate ? 0.26 + index * 0.045 : 0, ease: "easeOut" }} />)}
    </svg>
  );
};

export { SilverpointFrame };
