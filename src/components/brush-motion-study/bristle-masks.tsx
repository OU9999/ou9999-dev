import type { ReactNode } from "react";
import type { BrushMaskProps } from "@/components/brush-motion-study/motion-types";
import { clamp01, getStrokeAxes, seededNoise, smoothRange } from "@/components/brush-motion-study/motion-math";

interface BristleSurfaceProps extends BrushMaskProps {
  mechanism: string;
  children: ReactNode;
}

const pressureContactPath = "M" + Array.from({ length: 160 }, (_, index) => {
  const angle = index / 160 * Math.PI * 2;
  const roughness = 0.965 + seededNoise(index + 1502) * 0.07;
  return Math.cos(angle) * roughness + " " + Math.sin(angle) * roughness;
}).join(" L") + " Z";

const turningContactPath = "M" + Array.from({ length: 194 }, (_, index) => {
  const side = index < 97 ? 1 : -1;
  const unit = index < 97 ? index / 96 : (193 - index) / 96;
  const y = -1 + unit * 2;
  const taper = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(y), 12)));
  const tooth = (seededNoise(index + 1820) - 0.5) * 0.18;
  return side * (0.92 + tooth) * taper + " " + y;
}).join(" L") + " Z";

const BristleSurface = ({ id, progress, width, height, vertical, mechanism, children }: BristleSurfaceProps) => {
  const axes = getStrokeAxes(width, height, vertical);

  return <mask id={id} x={0} y={0} width={width} height={height} maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" data-deposit-mechanism={mechanism}>
    {progress >= 1 ? <rect width={width} height={height} fill="white" /> : progress > 0 && <g transform={axes.transform}>{children}</g>}
  </mask>;
};

/** Fine independent contact tips; deposited polygons only grow along the stroke. */
const RakedBristlesMask = (props: BrushMaskProps) => {
  const progress = clamp01(props.progress);
  const { length, breadth } = getStrokeAxes(props.width, props.height, props.vertical);
  const count = props.vertical ? 192 : 128;
  const step = breadth / (count - 1);
  const margin = length * 0.025;

  return <BristleSurface {...props} mechanism="raked-bristles">
    <g fill="white">
      {Array.from({ length: count }, (_, index) => {
        const edge = Math.abs(index / (count - 1) - 0.5) * 2;
        const center = index * step + (seededNoise(index + 710) - 0.5) * step * 0.18;
        const half = step * (1.55 + seededNoise(index + 120) * 0.22) * 0.5;
        const start = 0.018 + seededNoise(index + 390) * 0.055 + edge * edge * 0.06;
        const end = 0.8 + seededNoise(index + 590) * 0.12 + edge * 0.04;
        const contact = clamp01((progress - start) / (end - start));
        const taper = Math.min(length * 0.04, breadth * 0.12) * (0.45 + seededNoise(index + 905) * 0.8);
        const tip = -margin + (length + margin * 3 + taper) * contact;
        const shoulder = Math.max(-margin, tip - taper);
        const path = "M" + -margin + " " + (center - half) + " L" + shoulder + " " + (center - half) + " L" + tip + " " + center + " L" + shoulder + " " + (center + half) + " L" + -margin + " " + (center + half) + " Z";

        return contact > 0 && <path key={index} d={path} />;
      })}
    </g>
  </BristleSurface>;
};

/** A loaded contact spreads in place before successive rolling impressions accumulate. */
const PressureRollMask = (props: BrushMaskProps) => {
  const progress = clamp01(props.progress);
  const { length, breadth } = getStrokeAxes(props.width, props.height, props.vertical);
  const count = 144;

  return <BristleSurface {...props} mechanism="pressure-roll">
    <g fill="white">
      {Array.from({ length: count }, (_, index) => {
        const time = index / (count - 1) * 0.92;
        const arrival = smoothRange(progress, time, time + 0.014);
        const pressure = smoothRange(time, 0, 0.19) * (1 - 0.7 * smoothRange(time, 0.88, 0.98));
        const travel = clamp01((time - 0.18) / 0.74);
        const origin = props.vertical ? 0.055 : 0.17;
        const centerX = length * (origin + (1.1 - origin) * travel);
        const centerY = breadth * (0.5 + Math.sin(travel * Math.PI) * 0.065);
        const radiusX = length * (0.025 + pressure * 0.07);
        const radiusY = breadth * (0.06 + pressure * 0.72);
        const angle = -7 + Math.sin(time * Math.PI * 1.15) * 13;

        return arrival > 0 && <path key={index} d={pressureContactPath} transform={"translate(" + centerX + " " + centerY + ") rotate(" + angle + ") scale(" + radiusX + " " + radiusY + ")"} opacity={arrival * (0.5 + pressure * 0.5)} />;
      })}
    </g>
  </BristleSurface>;
};

/** A flat contact turns while travelling; every earlier rotated impression remains. */
const LiftTurnMask = (props: BrushMaskProps) => {
  const progress = clamp01(props.progress);
  const { length, breadth } = getStrokeAxes(props.width, props.height, props.vertical);
  const count = 152;

  return <BristleSurface {...props} mechanism="lift-turn">
    <g fill="white">
      {Array.from({ length: count }, (_, index) => {
        const time = index / (count - 1) * 0.94;
        const arrival = smoothRange(progress, time, time + 0.012);
        const pressure = smoothRange(time, 0, 0.11) * (1 - smoothRange(time, 0.84, 0.97) * 0.78);
        const travel = clamp01((time - 0.025) / 0.89);
        const centerX = length * (-0.05 + travel * 1.22);
        const centerY = breadth * (0.5 + Math.sin(travel * Math.PI) * 0.035);
        const radiusX = length * (0.025 + pressure * 0.035);
        const radiusY = breadth * (0.57 + pressure * 0.21);
        const angle = -48 + smoothRange(time, 0.08, 0.72) * 96 + smoothRange(time, 0.82, 0.96) * 21;

        return arrival > 0 && <path key={index} d={turningContactPath} transform={"translate(" + centerX + " " + centerY + ") rotate(" + angle + ") scale(" + radiusX + " " + radiusY + ")"} opacity={arrival} />;
      })}
    </g>
    {props.vertical && <rect width={length} height={breadth} fill="white" opacity={smoothRange(progress, 0.96, 0.99)} data-deposit-residue="final-contact-settle" />}
  </BristleSurface>;
};

export { RakedBristlesMask, PressureRollMask, LiftTurnMask };
