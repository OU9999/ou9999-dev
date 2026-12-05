"use client";

import { motion } from "motion/react";

interface GrainRevealMaskProps {
  id: string;
  width: number;
  height: number;
  animate: boolean;
  replayKey: number;
  vertical?: boolean;
  reverse?: boolean;
  delay?: number;
  duration?: number;
  pressure?: boolean;
}

const frontNoise = (index: number): number => {
  const value = Math.sin(index * 12.9898 + 17.21) * 43758.5453;
  return (value - Math.floor(value)) * 2 - 1;
};

const getFrontContour = (mainAxis: number, crossAxis: number, vertical: boolean, pressure: boolean): string => {
  const count = crossAxis > 300 ? (vertical ? 112 : 80) : 16;
  const padding = crossAxis * 0.06 + 3;
  const back = -mainAxis * 1.6;
  const points: string[] = [];

  for (let index = 0; index <= count; index += 1) {
    const across = -padding + (crossAxis + padding * 2) * index / count;
    const position = Math.max(0, Math.min(1, across / crossAxis));
    const loadedBow = Math.sin(position * Math.PI) * (pressure ? 16 : 9);
    const fineBristles = frontNoise(index) * (vertical ? 4.5 : 8.5) + Math.sin(index * 2.37) * 1.1;
    const forward = loadedBow + fineBristles;
    points.push(vertical ? across + " " + forward : forward + " " + across);
  }

  return vertical
    ? "M" + -padding + " " + back + " L" + points.join(" L") + " L" + (crossAxis + padding) + " " + back + " Z"
    : "M" + back + " " + -padding + " L" + points.join(" L") + " L" + back + " " + (crossAxis + padding) + " Z";
};

const GrainRevealMask = ({ id, width, height, animate, replayKey, vertical = false, reverse = false, delay = 0, duration = 1.08, pressure = true }: GrainRevealMaskProps) => {
  const crossAxis = vertical ? width : height;
  const mainAxis = vertical ? height : width;
  const presentationKey = String(replayKey) + (animate ? "-motion" : "-still");
  const mirror = reverse ? (vertical ? "translate(0 " + mainAxis + ") scale(1 -1)" : "translate(" + mainAxis + " 0) scale(-1 1)") : undefined;

  return (
    <mask id={id} x={0} y={0} width={width} height={height} maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
      {!animate ? <rect width={width} height={height} fill="white" /> : <g transform={mirror}>
        <motion.g key={presentationKey} fill="white" data-brush-reveal="grain-front" data-front-axis={vertical ? "y" : "x"} initial={vertical ? { y: -40 } : { x: -40 }} animate={vertical ? { y: mainAxis + 40 } : { x: mainAxis + 40 }} transition={{ delay, duration, ease: pressure ? [0.42, 0.08, 0.22, 1] : [0.3, 0.05, 0.24, 1] }}>
          <path d={getFrontContour(mainAxis, crossAxis, vertical, pressure)} />
        </motion.g>
      </g>}
    </mask>
  );
};

export { GrainRevealMask };
