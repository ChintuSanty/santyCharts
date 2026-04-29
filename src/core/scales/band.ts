export type BandScale = {
  (cat: string): number;
  domain: readonly string[];
  bandwidth: number;
};

export function bandScale(
  domain: readonly string[],
  range: readonly [number, number],
  paddingInner = 0.15,
  paddingOuter = 0.05
): BandScale | null {
  if (domain.length === 0) return null;
  const [r0, r1] = range;
  const n = domain.length;
  const inner = Math.max(0.001, 1 - paddingInner);
  const step = (r1 - r0) / (n - paddingInner + 2 * paddingOuter);
  const bandwidth = step * inner;
  const offset = step * paddingOuter;
  const index = new Map(domain.map((d, i) => [d, i] as const));

  const scale = (cat: string) => {
    const i = index.get(cat);
    if (i === undefined) return r0;
    return r0 + offset + i * step;
  };
  scale.domain = domain;
  scale.bandwidth = bandwidth;
  return scale as BandScale;
}
