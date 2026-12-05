import type { BrushMaskProps } from "@/components/brush-motion-study/motion-types";
import { getStrokeAxes, seededNoise, smoothRange } from "@/components/brush-motion-study/motion-math";

const PreviousFrontMask = ({ id, progress, width, height, vertical = false }: BrushMaskProps) => {
  const { length, breadth, transform } = getStrokeAxes(width, height, vertical);
  const count = vertical ? 112 : 80;
  const padding = breadth * 0.06 + 3;
  const back = -length * 1.6;
  const points = Array.from({ length: count + 1 }, (_, index) => {
    const across = -padding + (breadth + padding * 2) * index / count;
    const position = Math.max(0, Math.min(1, across / breadth));
    const forward = Math.sin(position * Math.PI) * 16 + (seededNoise(index) * 2 - 1) * (vertical ? 4.5 : 8.5) + Math.sin(index * 2.37) * 1.1;
    return forward + " " + across;
  });
  const path = "M" + back + " " + -padding + " L" + points.join(" L") + " L" + back + " " + (breadth + padding) + " Z";
  const position = -40 + smoothRange(progress, 0, 1) * (length + 80);

  return <mask id={id} x={0} y={0} width={width} height={height} maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
    {progress >= 1 ? <rect width={width} height={height} fill="white" /> : progress > 0 ? <g transform={transform}><path fill="white" d={path} transform={"translate(" + position + " 0)"} /></g> : null}
  </mask>;
};

export { PreviousFrontMask };
