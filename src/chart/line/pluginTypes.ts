import type { FC } from "react";
import type { DataRow } from "../../core/types";
import type { LinearScale } from "../../core/scales/linear";

export type LineSeriesPayload = {
  xs: readonly number[];
  ys: readonly number[];
  tuples: readonly DataRow[];
  xKey: string;
  yKey: string;
  xScale: LinearScale;
  yScale: LinearScale;
};

export type LinePluginProps = { series: LineSeriesPayload };

export type LinePlugin = {
  id: string;
  Overlay?: FC<LinePluginProps>;
};

export function composeLinePlugins(...p: (LinePlugin | undefined)[]): LinePlugin[] {
  return p.filter((x): x is LinePlugin => x != null);
}
