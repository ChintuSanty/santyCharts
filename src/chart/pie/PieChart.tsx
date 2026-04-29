import { useMemo } from "react";
import { ChartFrame, useChartEnv } from "../../core/ChartFrame";
import { darkTheme, lightTheme } from "../../core/theme/presets";
import type { DataRow } from "../../core/types";
import { arcPath, donutArcPath } from "./geometry";

export type PieChartProps<T extends DataRow> = {
  data: readonly T[];
  labelKey: keyof T & string;
  valueKey: keyof T & string;
  height?: number;
  theme?: "light" | "dark";
  innerRadiusRatio?: number;
  showLegend?: boolean;
  ariaLabel?: string;
};

/** @public Pie or donut slices sized by numeric `valueKey` */
export function PieChart<T extends DataRow>(props: PieChartProps<T>) {
  const th = props.theme === "dark" ? darkTheme : lightTheme;
  return (
    <ChartFrame height={props.height ?? 300} theme={th} aria-label={props.ariaLabel ?? "Pie chart"}>
      <PieSlices {...props} />
    </ChartFrame>
  );
}

function PieSlices<T extends DataRow>(props: PieChartProps<T>) {
  const { layout, theme } = useChartEnv();
  const r = Math.min(layout.innerWidth, layout.innerHeight) / 2;
  const cx = layout.innerWidth / 2;
  const cy = layout.innerHeight / 2;

  const values = useMemo(
    () => props.data.map((d) => Math.max(0, typeof d[props.valueKey] === "number" ? (d[props.valueKey] as number) : Number(d[props.valueKey]) || 0)),
    [props.data, props.valueKey]
  );
  const total = values.reduce((a, b) => a + b, 0);

  const angles = useMemo(() => {
    if (total <= 0) return [] as { start: number; end: number }[];
    const out: { start: number; end: number }[] = [];
    let a = -Math.PI / 2;
    const full = Math.PI * 2;
    for (const v of values) {
      const span = (v / total) * full;
      const start = a;
      const end = a + span;
      out.push({ start, end });
      a = end;
    }
    return out;
  }, [values, total]);

  const rInner = Math.max(0, Math.min(0.95, props.innerRadiusRatio ?? 0)) * r;
  const pad = 0.012;

  if (total <= 0) return null;

  return (
    <>
      {props.data.map((_d, i) => {
        const { start, end } = angles[i]!;
        const adjStart = start + (i > 0 ? pad : 0);
        const adjEnd = end - (i < props.data.length - 1 ? pad : 0);
        const color = theme.series[i % theme.series.length] ?? "#0369a1";
        const path = rInner > 0 ? donutArcPath(cx, cy, r, rInner, adjStart, adjEnd) : arcPath(cx, cy, r, adjStart, adjEnd);
        return <path key={`p-${i}`} d={path} fill={color} stroke={theme.background} strokeWidth={1} />;
      })}
      {props.showLegend !== false ? (
        <g fontSize={12} fill={theme.muted}>
          {props.data.map((d, i) => {
            const color = theme.series[i % theme.series.length] ?? "#0369a1";
            const row = i * 18;
            return (
              <g key={`lg-${i}`} transform={`translate(${layout.innerWidth * 0.04},${row})`}>
                <rect width={12} height={12} rx={2} fill={color} />
                <text x={18} y={10}>
                  {String(d[props.labelKey])}
                </text>
              </g>
            );
          })}
        </g>
      ) : null}
    </>
  );
}
