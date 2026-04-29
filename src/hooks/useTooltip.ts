import { useMemo } from "react";
import { useChartEnv } from "../core/ChartFrame";

/** Nearest datum index along sorted X axis (for pointers in plot space). @public */
export function bisectNearest(xs: readonly number[], xData: number): number {
  if (xs.length === 0) return 0;
  let lo = 0;
  let hi = xs.length - 1;
  if (xData <= xs[lo]!) return lo;
  if (xData >= xs[hi]!) return hi;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    const xm = xs[mid]!;
    if (xData < xm) hi = mid;
    else lo = mid;
  }
  const a = xs[lo]!;
  const b = xs[hi]!;
  return Math.abs(xData - a) <= Math.abs(b - xData) ? lo : hi;
}

/**
 * Resolves `{ xPlot, datumIndex }` from current pointer — requires pointer in inner coords.
 * @public
 */
export function useNearestDatum(xs: readonly number[], xInvert: (px: number) => number): {
  idx: number;
  xPlot: number;
  active: boolean;
} {
  const { pointer, layout } = useChartEnv();
  return useMemo(() => {
    if (!pointer.active || xs.length === 0) {
      return { idx: 0, xPlot: 0, active: false };
    }
    const xData = xInvert(pointer.x);
    const idx = bisectNearest(xs, xData);
    const xPlot = pointer.x;
    return { idx, xPlot, active: pointer.active && layout.innerWidth > 0 };
  }, [pointer, xs, xInvert, layout.innerWidth]);
}
