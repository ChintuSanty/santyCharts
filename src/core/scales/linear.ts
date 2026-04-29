/** Linear numeric scale mapping domain → range. */

export type LinearScale = {
  (v: number): number;
  domain: readonly [number, number];
  range: readonly [number, number];
  invert: (p: number) => number;
};

function clamp(n: number, fb = 0): number {
  return Number.isFinite(n) ? n : fb;
}

export function extent(values: readonly number[]): [number, number] {
  if (values.length === 0) return [0, 1];
  let min = values[0]!;
  let max = values[0]!;
  for (const v of values) {
    if (v < min) min = v;
    if (v > max) max = v;
  }
  if (min === max) return [min - 1, max + 1];
  return [min, max];
}

export function padDomain(domain: readonly [number, number], frac = 0.05): [number, number] {
  const [a, b] = domain;
  const w = b - a;
  const p = w * frac;
  return [a - p, b + p];
}

export function linearScale(domain: readonly [number, number], range: readonly [number, number]): LinearScale {
  const d0 = clamp(domain[0]);
  const d1 = clamp(domain[1]);
  const [r0, r1] = range;
  const span = d1 === d0 ? 1 : d1 - d0;
  const rSpan = r1 - r0;

  const scale = (v: number) => r0 + ((clamp(v) - d0) / span) * rSpan;
  scale.domain = domain;
  scale.range = range;
  scale.invert = (p: number) => d0 + ((clamp(p) - r0) / rSpan) * span;
  return scale as LinearScale;
}
