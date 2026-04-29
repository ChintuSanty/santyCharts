import { memo, type FC } from "react";
import { useChartEnv } from "../../../core/ChartFrame";
import type { LinePluginProps } from "../pluginTypes";

export type TooltipPluginOptions = {
  /** Custom tooltip body formatter */
  format?: (row: Record<string, unknown>, xKey: string, yKey: string) => string;
};

/** @public Hover & touch tooltip (HTML overlay above SVG) */
export function createTooltipPlugin(opts?: TooltipPluginOptions): {
  id: string;
  Overlay: FC<LinePluginProps>;
} {
  const Overlay = memo(function LineTooltip(props: LinePluginProps) {
    const { pointer, layout, theme } = useChartEnv();
    const { xs, tuples, xKey, yKey, xScale } = props.series;
    if (!pointer.active || xs.length === 0) return null;
    const xData = xScale.invert(pointer.x);
    let lo = 0;
    let hi = xs.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      const xm = xs[mid]!;
      if (xData < xm) hi = mid;
      else lo = mid;
    }
    const idx = Math.abs(xData - xs[lo]!) <= Math.abs(xs[hi]! - xData) ? lo : hi;
    const row = tuples[idx] as Record<string, unknown>;
    const label =
      opts?.format?.(row, xKey, yKey) ?? `${String(xKey)}: ${String(row[xKey])}\n${String(yKey)}: ${String(row[yKey])}`;
    const nx = pointer.x + layout.margin.left + 12;
    const ny = pointer.y + layout.margin.top;

    return (
      <pre
        style={{
          position: "absolute",
          left: Math.min(layout.width - 180, nx),
          top: Math.min(layout.height - 88, ny - 76),
          maxWidth: 180,
          margin: 0,
          padding: "8px 10px",
          borderRadius: 8,
          background: theme.mode === "dark" ? "#0f172acc" : "#ffffff",
          border: `1px solid ${theme.axis}`,
          color: theme.foreground,
          boxShadow: "0 8px 24px rgba(0,0,0,.12)",
          fontSize: 12,
          lineHeight: 1.35,
          pointerEvents: "none",
        }}
        role="status"
        aria-live="polite"
      >
        {label}
      </pre>
    );
  });

  return { id: "santycharts-tooltip", Overlay };
}
