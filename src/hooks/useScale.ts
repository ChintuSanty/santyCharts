import { useMemo } from "react";
import { extent, linearScale, padDomain, type LinearScale } from "../core/scales/linear";

export type UseLinearScaleResult = {
  domain: readonly [number, number];
  scale: LinearScale;
};

/**
 * Stable linear scale mapping numeric values into [0, size] pixels.
 * @public
 */
export function useLinearScale(
  values: readonly number[],
  size: number,
  options?: { pad?: number; inverted?: boolean; domainOverride?: readonly [number, number] | null }
): UseLinearScaleResult {
  const pad = options?.pad ?? 0.05;
  const inverted = options?.inverted ?? true;
  const override = options?.domainOverride ?? null;

  const oKey = override ? `${override[0]}:${override[1]}` : "";
  return useMemo(() => {
    const base = extent(values);
    const dom = padDomain(override ? [override[0], override[1]] : base, pad);
    const range: [number, number] = inverted ? [size, 0] : [0, size];
    const scale = linearScale(dom, range);
    return { domain: dom, scale };
  }, [values, size, pad, inverted, oKey]);
}
