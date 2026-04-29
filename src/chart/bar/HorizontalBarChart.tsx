import { useMemo } from "react";
import { ChartFrame, useChartEnv } from "../../core/ChartFrame";
import { darkTheme, lightTheme } from "../../core/theme/presets";
import type { DataRow } from "../../core/types";
import { extent, linearScale, padDomain } from "../../core/scales/linear";
import { bandScale } from "../../core/scales/band";
import { formatTick } from "../../utils/formatTick";

export type HorizontalBarChartProps<T extends DataRow> = {
  data: readonly T[];
  categoryKey: keyof T & string;
  valueKey: keyof T & string;
  height?: number;
  theme?: "light" | "dark";
  color?: string;
  ariaLabel?: string;
};

/** Bars grow horizontally—mirrors Observable “horizontal bar” demos. */
export function HorizontalBarChart<T extends DataRow>(props: HorizontalBarChartProps<T>) {
  const th = props.theme === "dark" ? darkTheme : lightTheme;
  return (
    <ChartFrame
      height={props.height ?? 260}
      theme={th}
      margin={{ left: 120 }}
      aria-label={props.ariaLabel ?? "Horizontal bar chart"}
    >
      <HorizontalBarPainting {...props} tuples={props.data} stroke={props.color ?? th.series[0] ?? "#0369a1"} />
    </ChartFrame>
  );
}

function HorizontalBarPainting<T extends DataRow>(
  props: HorizontalBarChartProps<T> & { tuples: readonly T[]; stroke: string }
) {
  const { layout, theme } = useChartEnv();
  const { innerWidth, innerHeight } = layout;

  const rows = props.tuples;
  const labels = useMemo(() => rows.map((r) => String(r[props.categoryKey])), [rows, props.categoryKey]);
  const vals = useMemo(
    () =>
      rows.map((r) =>
        typeof r[props.valueKey] === "number" ? (r[props.valueKey] as number) : Number(r[props.valueKey]) || 0
      ),
    [rows, props.valueKey]
  );

  const xd = padDomain(extent(vals), 0.08);
  const xScale = linearScale(xd, [0, innerWidth]);
  const yBand = bandScale(labels, [0, innerHeight], 0.22, 0.08);

  const ticks = useMemo(() => {
    const [a, b] = xd;
    const acc: number[] = [];
    for (let i = 0; i <= 5; i++) acc.push(a + (i / 5) * (b - a));
    return acc;
  }, [xd]);

  if (!yBand) return null;

  const stroke = props.stroke;

  return (
    <>
      {ticks.map((t, i) => (
        <line
          key={`bg-${i}`}
          x1={xScale(t)}
          x2={xScale(t)}
          y1={0}
          y2={innerHeight}
          stroke={theme.grid}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {rows.map((row, i) => {
        const lbl = String(row[props.categoryKey]);
        const y = yBand(lbl);
        const v = vals[i]!;
        const bh = yBand.bandwidth;
        const x0 = xScale(0);
        const x1 = xScale(v);
        const left = Math.min(x0, x1);
        const w = Math.abs(x1 - x0);
        return (
          <rect key={`b-${i}`} x={left} y={y} width={Math.max(w, 0)} height={bh} rx={4} fill={stroke} opacity={0.92} />
        );
      })}
      <g fontSize={11} fill={theme.muted} textAnchor="middle">
        {ticks.map((t, i) => (
          <text key={`xt-${i}`} x={xScale(t)} y={innerHeight + 22}>
            {formatTick(t)}
          </text>
        ))}
      </g>
      <g fontSize={11} fill={theme.muted} textAnchor="end">
        {labels.map((lbl, i) => (
          <text key={`yl-${i}`} x={-8} y={yBand(lbl) + yBand.bandwidth / 2 + 4}>
            {lbl}
          </text>
        ))}
      </g>
      {xd[0] < 0 && xd[1] > 0 ? (
        <line x1={xScale(0)} x2={xScale(0)} y1={0} y2={innerHeight} stroke={theme.axis} strokeWidth={1} />
      ) : null}
    </>
  );
}
