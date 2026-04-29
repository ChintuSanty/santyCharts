import { useMemo } from "react";
import { ChartFrame, useChartEnv } from "../../core/ChartFrame";
import { darkTheme, lightTheme } from "../../core/theme/presets";
import type { DataRow } from "../../core/types";
import { extent, linearScale, padDomain } from "../../core/scales/linear";
import { bandScale } from "../../core/scales/band";
import { formatTick } from "../../utils/formatTick";

export type BarChartProps<T extends DataRow> = {
  data: readonly T[];
  categoryKey: keyof T & string;
  valueKey: keyof T & string;
  height?: number;
  theme?: "light" | "dark";
  color?: string;
  ariaLabel?: string;
};

/** @public Horizontal grid + rounded bars across categories */
export function BarChart<T extends DataRow>(props: BarChartProps<T>) {
  const th = props.theme === "dark" ? darkTheme : lightTheme;
  return (
    <ChartFrame height={props.height ?? 260} theme={th} aria-label={props.ariaLabel ?? "Bar chart"}>
      <BarPainting {...props} tuples={props.data} stroke={props.color ?? th.series[0] ?? "#0369a1"} />
    </ChartFrame>
  );
}

function BarPainting<T extends DataRow>(props: BarChartProps<T> & { tuples: readonly T[]; stroke: string }) {
  const { layout, theme } = useChartEnv();
  const { innerWidth, innerHeight } = layout;

  const rows = props.tuples;
  const labels = useMemo(() => rows.map((r) => String(r[props.categoryKey])), [rows, props.categoryKey]);
  const vals = useMemo(
    () => rows.map((r) => (typeof r[props.valueKey] === "number" ? (r[props.valueKey] as number) : Number(r[props.valueKey]) || 0)),
    [rows, props.valueKey]
  );

  const yd = padDomain(extent(vals), 0.08);
  const yScale = linearScale(yd, [innerHeight, 0]);
  const xBand = bandScale(labels, [0, innerWidth], 0.2, 0.06);

  const ticks = useMemo(() => {
    const [a, b] = yd;
    const acc: number[] = [];
    for (let i = 0; i <= 5; i++) acc.push(a + (i / 5) * (b - a));
    return acc;
  }, [yd]);

  if (!xBand) return null;

  const stroke = props.stroke;

  return (
    <>
      {ticks.map((t, i) => (
        <line
          key={`bg-${i}`}
          x1={0}
          x2={innerWidth}
          y1={yScale(t)}
          y2={yScale(t)}
          stroke={theme.grid}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {rows.map((row, i) => {
        const lbl = String(row[props.categoryKey]);
        const x = xBand(lbl);
        const v = vals[i]!;
        const bw = xBand.bandwidth;
        const y0 = yScale(0);
        const y1 = yScale(v);
        const top = Math.min(y0, y1);
        const h = Math.abs(y1 - y0);
        return (
          <rect key={`b-${i}`} x={x} y={top} width={bw} height={Math.max(h, 0)} rx={4} fill={stroke} opacity={0.92} />
        );
      })}
      <g fontSize={11} fill={theme.muted} textAnchor="end">
        {ticks.map((t, i) => (
          <text key={`yt-${i}`} x={-8} y={yScale(t) + 4}>
            {formatTick(t)}
          </text>
        ))}
      </g>
      <g fontSize={11} fill={theme.muted} textAnchor="middle">
        {labels.map((lbl, i) => (
          <text key={`xl-${i}`} x={xBand(lbl) + xBand.bandwidth / 2} y={innerHeight + 22}>
            {lbl}
          </text>
        ))}
      </g>
      {yd[0] < 0 && yd[1] > 0 ? (
        <line x1={0} x2={innerWidth} y1={yScale(0)} y2={yScale(0)} stroke={theme.axis} strokeWidth={1} />
      ) : null}
    </>
  );
}
