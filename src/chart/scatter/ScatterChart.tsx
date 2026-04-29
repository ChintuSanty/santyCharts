import { memo, useMemo } from "react";
import { ChartFrame, useChartEnv } from "../../core/ChartFrame";
import { darkTheme, lightTheme } from "../../core/theme/presets";
import type { DataRow } from "../../core/types";
import { extent, linearScale, padDomain } from "../../core/scales/linear";
import { useLinearScale } from "../../hooks/useScale";
import type { LinearScale } from "../../core/scales/linear";
import { GridLines } from "../primitives/grid";
import { formatTick } from "../../utils/formatTick";

export type ScatterChartProps<T extends DataRow> = {
  data: readonly T[];
  xKey: keyof T & string;
  yKey: keyof T & string;
  /** Bubble radii mapped from numeric field when set */
  rKey?: keyof T & string;
  height?: number;
  theme?: "light" | "dark";
  color?: string;
  /** Pixel radius when `rKey` omitted */
  dotRadius?: number;
  minBubbleRadius?: number;
  maxBubbleRadius?: number;
  ariaLabel?: string;
};

function toNum(v: unknown): number {
  return typeof v === "number" && Number.isFinite(v) ? v : Number(v) || 0;
}

/** Cartesian scatter / bubble plot (D3 gallery “dots” family). */
export function ScatterChart<T extends DataRow>(props: ScatterChartProps<T>) {
  const th = props.theme === "dark" ? darkTheme : lightTheme;
  return (
    <ChartFrame height={props.height ?? 280} theme={th} aria-label={props.ariaLabel ?? "Scatter plot"}>
      <ScatterPainting {...props} stroke={props.color ?? th.series[0] ?? "#0369a1"} />
    </ChartFrame>
  );
}

const ScatterPainting = memo(function ScatterPainting<T extends DataRow>(
  props: ScatterChartProps<T> & { stroke: string }
) {
  const { layout, theme } = useChartEnv();
  const { innerWidth, innerHeight } = layout;

  const xs = useMemo(
    () => props.data.map((r) => toNum(r[props.xKey])),
    [props.data, props.xKey]
  );
  const ys = useMemo(
    () => props.data.map((r) => toNum(r[props.yKey])),
    [props.data, props.yKey]
  );
  const rs = useMemo(() => {
    const rk = props.rKey;
    if (!rk) return null;
    return props.data.map((r) => Math.max(0, toNum(r[rk])));
  }, [props.data, props.rKey]);

  const xd = useLinearScale(xs, innerWidth, { pad: 0.06, inverted: false, domainOverride: null });
  const yd = useLinearScale(ys, innerHeight, { pad: 0.08, inverted: true, domainOverride: null });

  const xScale = xd.scale;
  const yScale = yd.scale;

  const radiiPx = useMemo(() => {
    const base = props.dotRadius ?? 4;
    if (!rs || !props.rKey) return props.data.map(() => base);
    const [lo, hi] = extent(rs);
    if (hi <= lo) return props.data.map(() => base);
    const mn = props.minBubbleRadius ?? 3;
    const mx = props.maxBubbleRadius ?? 14;
    const sr = padDomain([lo, hi], 0);
    const s = linearScale(sr, [mn, mx]);
    return rs.map((v) => s(v));
  }, [props.data, rs, props.rKey, props.dotRadius, props.minBubbleRadius, props.maxBubbleRadius]);

  const yTicks = useMemo(() => {
    const [a, b] = yd.domain as [number, number];
    const n = 5;
    const ticks: number[] = [];
    for (let i = 0; i <= n; i++) ticks.push(a + (i / n) * (b - a));
    return ticks;
  }, [yd.domain]);

  const xTicks = useMemo(() => {
    const [xa, xb] = xd.domain as [number, number];
    const ticks: number[] = [];
    const n = Math.min(6, Math.max(2, Math.floor(innerWidth / 72)));
    for (let i = 0; i < n; i++) {
      ticks.push(xa + (i / Math.max(n - 1, 1)) * (xb - xa));
    }
    return ticks;
  }, [xd.domain, innerWidth]);

  return (
    <>
      <GridLines innerWidth={innerWidth} innerHeight={innerHeight} yTicks={yTicks} yScale={yScale} theme={theme} />
      {props.data.map((_row, i) => {
        const x = xScale(xs[i]!);
        const y = yScale(ys[i]!);
        const r = radiiPx[i]!;
        return <circle key={i} cx={x} cy={y} r={r} fill={props.stroke} fillOpacity={0.75} stroke={theme.background} strokeWidth={1} />;
      })}
      <ScatterAxisLabels
        innerWidth={innerWidth}
        yTicks={yTicks}
        xTicks={xTicks}
        xScale={xScale}
        yScale={yScale}
        innerHeight={innerHeight}
        xKeyStr={String(props.xKey)}
        yKeyStr={String(props.yKey)}
      />
    </>
  );
});

function ScatterAxisLabels({
  innerWidth,
  yTicks,
  xTicks,
  xScale,
  yScale,
  innerHeight,
  xKeyStr,
  yKeyStr,
}: {
  innerWidth: number;
  yTicks: number[];
  xTicks: number[];
  xScale: LinearScale;
  yScale: LinearScale;
  innerHeight: number;
  xKeyStr: string;
  yKeyStr: string;
}) {
  const { theme } = useChartEnv();
  return (
    <>
      <g fill={theme.muted} fontSize={11} textAnchor="end">
        {yTicks.map((t, i) => (
          <text key={`y-${i}`} x={-8} y={yScale(t) + 4}>
            {formatTick(t)}
          </text>
        ))}
        <text x={-8} y={-6} fill={theme.muted} fontSize={10}>
          {yKeyStr}
        </text>
      </g>
      <g fill={theme.muted} fontSize={11} textAnchor="middle">
        {xTicks.map((t, i) => (
          <text key={`x-${i}`} x={xScale(t)} y={innerHeight + 22}>
            {formatTick(t)}
          </text>
        ))}
        <text x={innerWidth / 2} y={innerHeight + 36} fill={theme.muted} fontSize={10} textAnchor="middle">
          {xKeyStr}
        </text>
      </g>
    </>
  );
}
