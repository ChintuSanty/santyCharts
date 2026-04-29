import { memo, useEffect, useId, useMemo } from "react";
import { ChartFrame, useChartEnv } from "../../core/ChartFrame";
import { darkTheme, lightTheme } from "../../core/theme/presets";
import type { DataRow } from "../../core/types";
import { extent } from "../../core/scales/linear";
import type { LinearScale } from "../../core/scales/linear";
import { rowsToNumericSeries } from "../../core/data/coerce";
import { useLinearScale } from "../../hooks/useScale";
import { areaClosedPath, linePath } from "../primitives/pathLine";
import { GridLines } from "../primitives/grid";
import { formatTick } from "../../utils/formatTick";

export type AreaChartProps<T extends DataRow> = {
  data: readonly T[];
  xKey: keyof T & string;
  yKey: keyof T & string;
  height?: number;
  smooth?: boolean;
  stroke?: string;
  fill?: string;
  theme?: "light" | "dark";
  ariaLabel?: string;
  enableZoom?: boolean;
};

function sortRows<T extends DataRow>(rows: readonly T[], xKey: keyof T & string): T[] {
  return [...rows].sort((a, b) => {
    const ax = typeof a[xKey] === "number" ? (a[xKey] as number) : Number(a[xKey]) || 0;
    const bx = typeof b[xKey] === "number" ? (b[xKey] as number) : Number(b[xKey]) || 0;
    return ax - bx;
  });
}

function AreaWheelZoom({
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

/** Area under a series (baseline at y = 0 when visible, else chart bottom)— classic D3-style area. */
export function AreaChart<T extends DataRow>(props: AreaChartProps<T>) {
  const hid = useId().replace(/:/g, "");
  const surfaceId = `santycharts-area-${hid}`;
  const th = props.theme === "dark" ? darkTheme : lightTheme;

  const sorted = useMemo(() => sortRows(props.data, props.xKey), [props.data, props.xKey]);
  const extracted = useMemo(
    () => rowsToNumericSeries(sorted, props.xKey as keyof T & string, props.yKey as keyof T & string),
    [sorted, props.xKey, props.yKey]
  );

  const fullXd = useMemo(() => extent(extracted.xs) as [number, number], [extracted.xs]);

  const fill = props.fill ?? (th.series[0] ?? "#0369a1");
  const stroke = props.stroke ?? fill;

  return (
    <ChartFrame
      surfaceId={surfaceId}
      height={props.height ?? 280}
      theme={th}
      aria-label={props.ariaLabel ?? "Area chart"}
    >
      <AreaPainting
        xs={extracted.xs}
        ys={extracted.ys}
        tuples={extracted.tuples}
        xKey={String(props.xKey)}
        smooth={props.smooth === true}
        fill={fill}
        stroke={stroke}
        fullXd={fullXd}
        zoomSurfaceId={surfaceId}
        enableZoom={props.enableZoom !== false}
      />
    </ChartFrame>
  );
}

const AreaPainting = memo(function AreaPainting({
  xs,
  ys,
  tuples,
  xKey,
  smooth,
  fill,
  stroke,
  fullXd,
  zoomSurfaceId,
  enableZoom,
}: {
  xs: readonly number[];
  ys: readonly number[];
  tuples: readonly DataRow[];
  xKey: string;
  smooth: boolean;
  fill: string;
  stroke: string;
  fullXd: readonly [number, number];
  zoomSurfaceId: string;
  enableZoom: boolean;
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

  const points = useMemo(
    () => xs.map((xv, i) => ({ px: xd.scale(xv), py: yd.scale(ys[i]!) })),
    [xs, ys, xd, yd]
  );

  const yDom = yd.domain as [number, number];
  const baselineY = yDom[0] <= 0 && yDom[1] >= 0 ? yScale(0) : innerHeight;

  const dArea = useMemo(
    () => areaClosedPath(points, smooth ? "smooth" : "linear", baselineY),
    [points, smooth, baselineY]
  );
  const dLine = useMemo(() => linePath(points, smooth ? "smooth" : "linear"), [points, smooth]);

  const yTicks = useMemo(() => {
    const [a, b] = yDom;
    const n = 5;
    const ticks: number[] = [];
    for (let i = 0; i <= n; i++) ticks.push(a + (i / n) * (b - a));
    return ticks;
  }, [yDom]);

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
      <AreaWheelZoom surfaceId={zoomSurfaceId} fullDomain={fullXd} enabled={enableZoom} />
      <GridLines innerWidth={innerWidth} innerHeight={innerHeight} yTicks={yTicks} yScale={yScale} theme={theme} />
      <path
        d={dArea}
        fill={fill}
        fillOpacity={0.35}
        stroke="none"
      />
      <path
        d={dLine}
        fill="none"
        stroke={stroke}
        strokeWidth={2}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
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
      <AreaAxisLabels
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

function AreaAxisLabels({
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
