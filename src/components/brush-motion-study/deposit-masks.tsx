import type { ReactNode } from "react";
import type { BrushMaskProps } from "@/components/brush-motion-study/motion-types";
import { clamp01, getStrokeAxes, seededNoise, smoothRange } from "@/components/brush-motion-study/motion-math";

interface DepositMaskSurfaceProps extends BrushMaskProps {
  children: ReactNode;
  mechanism: string;
}

interface Fibre {
  id: number;
  y: number;
  bend: number;
  width: number;
  lag: number;
  path: string;
}

interface DryGap {
  id: number;
  x: number;
  lag: number;
  path: string;
}

interface ContactPass {
  id: number;
  start: number;
  end: number;
  center: number;
  reach: number;
  skew: number;
}

const fibreCount = 96;

const fibres: Fibre[] = Array.from({ length: fibreCount + 4 }, (_, id) => {
  const y = (id - 1.5) / fibreCount + (seededNoise(id + 80) - 0.5) * 0.0008;
  const bend = (seededNoise(id + 200) - 0.5) * 0.0012;
  return {
    id,
    y,
    bend,
    width: (1.55 + seededNoise(id + 13) * 0.15) / fibreCount,
    lag: seededNoise(id + 70) * 0.019,
    path: "M-0.025 " + y + " L1.025 " + (y + bend),
  };
});

const makeDryGapPath = (x: number, y: number, span: number, thickness: number, seed: number): string => {
  const fragments: string[] = [];
  for (let ridge = 0; ridge < 3; ridge += 1) {
    const offset = (ridge - 1) * thickness * 1.7;
    const start = x + seededNoise(seed + ridge * 9) * span * 0.18;
    const end = x + span * (0.72 + seededNoise(seed + ridge * 7 + 2) * 0.28);
    const middle = (start + end) * 0.5;
    const center = y + offset;
    const edge = thickness * (0.45 + seededNoise(seed + ridge * 3) * 0.45);
    fragments.push("M" + start + " " + center + " L" + (start + span * 0.14) + " " + (center - edge * 0.55) + " L" + middle + " " + (center - edge) + " L" + (end - span * 0.08) + " " + (center - edge * 0.32) + " L" + end + " " + center + " L" + (middle + span * 0.12) + " " + (center + edge * 0.7) + " L" + (start + span * 0.08) + " " + (center + edge * 0.3) + " Z");
  }
  return fragments.join(" ");
};

const dryGaps: DryGap[] = Array.from({ length: 30 }, (_, id) => {
  const group = Math.floor(id / 10);
  const x = 0.16 + group * 0.225 + seededNoise(id + 410) * 0.105;
  const y = 0.16 + seededNoise(id + 620) * 0.68;
  const span = 0.04 + seededNoise(id + 810) * 0.09;
  return {
    id,
    x,
    lag: 0.105 + seededNoise(id + 53) * 0.07,
    path: makeDryGapPath(x, y, span, 0.004 + seededNoise(id + 110) * 0.007, id + 900),
  };
});

const getDensityContact = (front: number, seed: number): string => {
  const points: string[] = [];
  for (let index = 0; index <= 96; index += 1) {
    const y = -0.05 + index / 96 * 1.1;
    const bowed = Math.sin(clamp01(y) * Math.PI) * 0.017;
    const teeth = (seededNoise(index + seed) - 0.5) * 0.035;
    points.push(front + bowed + teeth + " " + y);
  }
  return "M-1 -0.05 L" + points.join(" L") + " L-1 1.05 Z";
};

const contactPasses: ContactPass[] = [
  { id: 0, start: 0.015, end: 0.365, center: 0.135, reach: 0.465, skew: -0.065 },
  { id: 1, start: 0.285, end: 0.675, center: 0.455, reach: 0.795, skew: 0.047 },
  { id: 2, start: 0.565, end: 0.945, center: 0.765, reach: 1.04, skew: -0.038 },
];

const getContactPatch = (pass: ContactPass): string => {
  const halfBreadth = 0.62;
  const points: string[] = [];
  for (let side = 0; side < 2; side += 1) {
    for (let index = 0; index <= 96; index += 1) {
      const unit = side === 0 ? index / 96 : 1 - index / 96;
      const y = 0.5 - halfBreadth + unit * halfBreadth * 2;
      const teeth = (seededNoise(index + pass.id * 71 + side * 320) - 0.5) * 0.048 + Math.sin(index * 0.91) * 0.01;
      const loadedCenter = Math.sin(unit * Math.PI) * 0.022;
      const x = pass.center + pass.skew * (y - 0.5) + (side === 0 ? -0.16 - loadedCenter : 0.12 + loadedCenter) + teeth;
      points.push(x + " " + y);
    }
  }
  return "M" + points.join(" L") + " Z";
};

const DepositMaskSurface = ({ id, width, height, vertical, progress, mechanism, children }: DepositMaskSurfaceProps) => {
  const axes = getStrokeAxes(width, height, vertical);
  return (
    <mask id={id} x={0} y={0} width={width} height={height} maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" data-deposit-mechanism={mechanism}>
      {progress > 0 && <g transform={axes.transform}><g transform={"scale(" + axes.length + " " + axes.breadth + ")"}>{children}</g></g>}
    </mask>
  );
};

const DrySkipMask = (props: BrushMaskProps) => {
  const progress = clamp01(props.progress);
  const settled = smoothRange(progress, 0.87, 0.96);

  return (
    <DepositMaskSurface {...props} mechanism="dry-skip">
      <g fill="none" stroke="white" strokeLinecap="butt">
        {fibres.map((fibre) => {
          const length = Math.hypot(1.05, fibre.bend);
          const drawn = smoothRange(progress, 0.02 + fibre.lag, 0.75 + fibre.lag);
          return <path key={fibre.id} d={fibre.path} strokeWidth={fibre.width} strokeDasharray={drawn * length + " " + length * 2} />;
        })}
      </g>
      <rect x={-0.03} y={-0.04} width={1.06} height={1.08} fill="white" opacity={settled} />
      <g fill="black" data-deposit-residue="unloaded-fibres">
        {dryGaps.map((gap) => {
          const contact = 0.02 + gap.x * 0.73;
          const missing = 1 - smoothRange(progress, contact + gap.lag, contact + gap.lag + 0.085);
          return <path key={gap.id} d={gap.path} opacity={missing} />;
        })}
      </g>
    </DepositMaskSurface>
  );
};

const GrainCatchMask = (props: BrushMaskProps) => {
  const progress = clamp01(props.progress);
  const source = props.vertical ? "/imgs/about/about-brush-left.png" : "/imgs/header/home-brush-hard-chalk-steel-v1.png";
  const imageTransform = props.vertical ? "matrix(0 1 1 0 0 0)" : undefined;
  const contact = -0.12 + clamp01((progress - 0.02) / 0.88) * 1.34;
  const cohorts = [
    { threshold: props.vertical ? 0.26 : 0.45, lead: 0.012 },
    { threshold: props.vertical ? 0.14 : 0.25, lead: 0.002 },
    { threshold: props.vertical ? 0.04 : 0.075, lead: -0.012 },
  ];
  const settled = contact - 0.025;

  return (
    <DepositMaskSurface {...props} mechanism="grain-catch">
      {cohorts.map((cohort, index) => {
        const filterId = props.id + "-actual-grain-" + index;
        const clipId = props.id + "-grain-contact-" + index;
        const front = contact + cohort.lead;
        return <g key={index} data-deposit-residue="source-grain" data-deposit-density={index}>
          <defs>
            <filter id={filterId} x={0} y={0} width={1} height={1} filterUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
              <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.2126 0.7152 0.0722 0 0" result="pigment-light" />
              <feComposite in="pigment-light" in2="SourceAlpha" operator="in" result="pigment-density" />
              <feComponentTransfer in="pigment-density"><feFuncA type="linear" slope={40} intercept={-cohort.threshold * 40} /></feComponentTransfer>
            </filter>
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse"><path d={getDensityContact(front, 71)} /></clipPath>
          </defs>
          <g clipPath={"url(#" + clipId + ")"}><image href={source} x={0} y={0} width={1} height={1} preserveAspectRatio="none" transform={imageTransform} filter={"url(#" + filterId + ")"} /></g>
        </g>;
      })}
      <path d={getDensityContact(settled, 71)} fill="white" />
    </DepositMaskSurface>
  );
};

const DabDragMask = (props: BrushMaskProps) => {
  const progress = clamp01(props.progress);

  return (
    <DepositMaskSurface {...props} mechanism="dab-drag">
      {contactPasses.map((pass) => {
        const local = smoothRange(progress, pass.start, pass.end);
        const pressure = smoothRange(local, 0.01, 0.29);
        const touch = smoothRange(local, 0, 0.1);
        const drag = smoothRange(local, 0.12, 0.96);
        const start = pass.center - 0.172;
        const reach = pass.reach - start;
        const contactId = props.id + "-contact-" + pass.id;

        return <g key={pass.id} data-deposit-contact={pass.id}>
          <defs><clipPath id={contactId} clipPathUnits="userSpaceOnUse"><rect x={-0.25} y={0.5 - pressure * 0.62} width={1.5} height={pressure * 1.24} /></clipPath></defs>
          <g clipPath={"url(#" + contactId + ")"}>
          <path d={getContactPatch(pass)} fill="white" opacity={touch} />
          <g fill="none" stroke="white" strokeLinecap="butt">
            {fibres.map((fibre) => {
              const y = fibre.y;
              const first = start + pass.skew * (y - 0.5);
              const end = first + reach;
              const path = "M" + first + " " + y + " L" + end + " " + (y + fibre.bend);
              const lag = seededNoise(fibre.id + pass.id * 117 + 71) * 0.13;
              const drawn = clamp01((drag - lag) / (1 - lag));
              const length = Math.hypot(reach, fibre.bend);
              return <path key={fibre.id} d={path} strokeWidth={fibre.width} opacity={pressure} strokeDasharray={drawn * length + " " + length * 2} />;
            })}
          </g>
          </g>
        </g>;
      })}
      <rect x={-0.03} y={-0.04} width={1.06} height={1.08} fill="white" opacity={smoothRange(progress, 0.94, 0.99)} />
    </DepositMaskSurface>
  );
};

export { DrySkipMask, GrainCatchMask, DabDragMask };
