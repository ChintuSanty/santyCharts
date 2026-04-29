import { memo, useEffect, useId, useMemo, useState } from "react";
import { ChartFrame, useChartEnv } from "../../core/ChartFrame";
import { darkTheme, lightTheme } from "../../core/theme/presets";
import type { DataRow } from "../../core/types";
import { extent } from "../../core/scales/linear";
import { rowsToNumericSeries } from "../../core/data/coerce";
import { useLinearScale } from "../../hooks/useScale";
import type { LinearScale } from "../../core/scales/linear";
import { linePath } from "../primitives/pathLine";
import { GridLines } from "../primitives/grid";
import { formatTick } from "../../utils/formatTick";
import { LineCanvas } from "./LineCanvas";
import type { LinePlugin, LineSeriesPayload } from "./pluginTypes";

export type { LinePlugin } from "./pluginTypes";
export { composeLinePlugins } from "./pluginTypes";

export type LineChartProps<T extends DataRow> = {
  data: readonly T[];
  xKey: keyof T & string;
  yKey: keyof T & string;
  height?: number;
  smooth?: boolean;
  color?: string;
  theme?: "light" | "dark";
  canvasThreshold?: number;
  ariaLabel?: string;
  plugins?: readonly LinePlugin[];
  enableZoom?: boolean;
};

function sortRows<T extends DataRow>(rows: readonly T[], xKey: keyof T & string): T[] {
  return [...rows].sort((a, b) => {
    const ax = typeof a[xKey] === "number" ? (a[xKey] as number) : Number(a[xKey]) || 0;
    const bx = typeof b[xKey] === "number" ? (b[xKey] as number) : Number(b[xKey]) || 0;
    return ax - bx;
  });
}

function LineWheelZoom({
  surfaceId,
  fullDomain,
  enabled,
}: {
  surfaceId?: string;
  fullDomain: readonly [number, number];
  enabled: boolean;
}) {
  const { setXDomain, pointer, xDomain } = useChartEnv();

  useEffect(() => {
    if (!enabled || !surfaceId) return;
    const el = document.getElementById(surfaceId);
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (!pointer.active) return;
      e.preventDefault();
      const dom = xDomain ?? fullDomain;
      const span = dom[1] - dom[0];
      const mid = (dom[0] + dom[1]) / 2;
      const factor = e.deltaY > 0 ? 1.06 : 0.94;
      const nh = (span * factor) / 2;
      const lo = Math.max(fullDomain[0], mid - nh);
      const hi = Math.min(fullDomain[1], mid + nh);
      if (hi > lo + 1e-9) setXDomain([lo, hi]);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel as EventListener);
  }, [enabled, pointer.active, surfaceId, setXDomain, fullDomain, xDomain]);
  return null;
}

/** @public Declarative line chart: `xKey` / `yKey` map row fields; plugins extend behavior. */
export function LineChart<T extends DataRow>(props: LineChartProps<T>) {
  const hid = useId().replace(/:/g, "");
  const surfaceId = `santycharts-line-${hid}`;
  const th = props.theme === "dark" ? darkTheme : lightTheme;
  const [seriesPayload, setSeriesPayload] = useState<LineSeriesPayload | null>(null);

  const sorted = useMemo(() => sortRows(props.data, props.xKey), [props.data, props.xKey]);
  const extracted = useMemo(
    () => rowsToNumericSeries(sorted, props.xKey as keyof T & string, props.yKey as keyof T & string),
    [sorted, props.xKey, props.yKey]
  );

  const fullXd = useMemo(() => extent(extracted.xs) as [number, number], [extracted.xs]);

  const overlay = useMemo(() => {
    if (!seriesPayload || !props.plugins?.length) return null;
    return props.plugins.map((p) =>
      p.Overlay ? <p.Overlay key={p.id} series={seriesPayload} /> : null
    );
  }, [props.plugins, seriesPayload]);

  return (
    <ChartFrame
      surfaceId={surfaceId}
      height={props.height ?? 280}
      theme={th}
      aria-label={props.ariaLabel ?? "Line chart"}
      overlay={overlay}
    >
      <LinePainting
        xs={extracted.xs}
        ys={extracted.ys}
        tuples={extracted.tuples}
        xKey={String(props.xKey)}
        yKey={String(props.yKey)}
        smooth={props.smooth === true}
        stroke={props.color ?? th.series[0] ?? "#0369a1"}
        canvasThreshold={props.canvasThreshold ?? 5000}
        fullXd={fullXd}
        zoomSurfaceId={surfaceId}
        enableZoom={props.enableZoom !== false}
        setSeriesPayload={setSeriesPayload}
      />
    </ChartFrame>
  );
}

const LinePainting = memo(function LinePainting({
  xs,
  ys,
  tuples,
  xKey,
  yKey,
  smooth,
  stroke,
  canvasThreshold,
  fullXd,
  zoomSurfaceId,
  enableZoom,
  setSeriesPayload,
}: {
  xs: readonly number[];
  ys: readonly number[];
  tuples: readonly DataRow[];
  xKey: string;
  yKey: string;
  smooth: boolean;
  stroke: string;
  canvasThreshold: number;
  fullXd: readonly [number, number];
  zoomSurfaceId: string;
  enableZoom: boolean;
  setSeriesPayload: (p: LineSeriesPayload | null) => void;
}) {
  const { layout, theme, pointer, xDomain } = useChartEnv();
  const { innerWidth, innerHeight } = layout;

  const xd = useLinearScale(xs as number[], innerWidth, {
    pad: 0.02,
    inverted: false,
    domainOverride: xDomain,
  });
  const yd = useLinearScale(ys as number[], innerHeight, {
    pad: 0.08,
    inverted: true,
    domainOverride: null,
  });

  const xScale = xd.scale;
  const yScale = yd.scale;

  useEffect(() => {
    setSeriesPayload({ xs, ys, tuples, xKey, yKey, xScale, yScale });
    return () => setSeriesPayload(null);
  }, [xs, ys, tuples, xKey, yKey, setSeriesPayload, xd.domain, yd.domain, innerWidth, innerHeight]);

  const points = useMemo(
    () => xs.map((xv, i) => ({ px: xd.scale(xv), py: yd.scale(ys[i]!) })),
    [xs, ys, xd, yd]
  );

  const d = useMemo(() => linePath(points, smooth ? "smooth" : "linear"), [points, smooth]);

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

  const useCanvas = xs.length >= canvasThreshold;

  return (
    <>
      <LineWheelZoom surfaceId={zoomSurfaceId} fullDomain={fullXd} enabled={enableZoom} />
      <GridLines innerWidth={innerWidth} innerHeight={innerHeight} yTicks={yTicks} yScale={yScale} theme={theme} />
      {!useCanvas ? (
        <path
          d={d}
          fill="none"
          stroke={stroke}
          strokeWidth={2}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ) : (
        <foreignObject width={innerWidth} height={innerHeight} aria-hidden>
          <LineCanvas points={points} stroke={stroke} width={innerWidth} height={innerHeight} />
        </foreignObject>
      )}
      {pointer.active ? (
        <line
          x1={pointer.x}
          x2={pointer.x}
          y1={0}
          y2={innerHeight}
          stroke={theme.accent}
          strokeWidth={1}
          strokeDasharray="4 4"
          opacity={0.7}
          aria-hidden
        />
      ) : null}
      <AxisLabels
        yTicks={yTicks}
        xTicks={xTicks}
        xScale={xScale}
        yScale={yScale}
        innerHeight={innerHeight}
        xKeyStr={xKey}
        tuples={tuples}
      />
    </>
  );
});

function AxisLabels({
  yTicks,
  xTicks,
  xScale,
  yScale,
  innerHeight,
  xKeyStr,
  tuples,
}: {
  yTicks: number[];
  xTicks: number[];
  xScale: LinearScale;
  yScale: LinearScale;
  innerHeight: number;
  xKeyStr: string;
  tuples: readonly DataRow[];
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
      </g>
      <g fill={theme.muted} fontSize={11} textAnchor="middle">
        {xTicks.map((t, i) => {
          const idx = Math.round((i / Math.max(xTicks.length - 1, 1)) * Math.max(tuples.length - 1, 0));
          const raw = tuples[idx]?.[xKeyStr];
          const lbl = typeof raw === "string" ? raw : formatTick(t);
          return (
            <text key={`x-${i}`} x={xScale(t)} y={innerHeight + 22}>
              {lbl}
            </text>
          );
        })}
      </g>
    </>
  );
}
