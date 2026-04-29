import { memo } from "react";
import type { SantychartsTheme } from "../../core/types";
import type { LinearScale } from "../../core/scales/linear";

type GridProps = {
  innerWidth: number;
  innerHeight: number;
  yTicks: readonly number[];
  yScale: LinearScale;
  theme: SantychartsTheme;
};

export const GridLines = memo(function GridLines({ innerWidth, innerHeight: _h, yTicks, yScale, theme }: GridProps) {
  return (
    <g aria-hidden className="santycharts-grid">
      {yTicks.map((t, i) => {
        const y = yScale(t);
        return (
          <line
            key={`yg-${i}`}
            x1={0}
            x2={innerWidth}
            y1={y}
            y2={y}
            stroke={theme.grid}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </g>
  );
});
