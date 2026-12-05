const clamp01 = (value: number): number => Math.max(0, Math.min(1, value));

/** Smooth a value from zero at start to one at end. */
const smoothRange = (value: number, start: number, end: number): number => {
  const unit = clamp01((value - start) / (end - start));
  return unit * unit * (3 - 2 * unit);
};

/** Stable zero-to-one variation; no per-frame or hydration randomness. */
const seededNoise = (index: number): number => {
  const value = Math.sin(index * 12.9898 + 17.21) * 43758.5453;
  return value - Math.floor(value);
};

const getStrokeAxes = (width: number, height: number, vertical = false) => ({
  length: vertical ? height : width,
  breadth: vertical ? width : height,
  transform: vertical ? "matrix(0 1 1 0 0 0)" : undefined,
});

export { clamp01, smoothRange, seededNoise, getStrokeAxes };
