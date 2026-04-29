import { memo, useMemo } from "react";
import { ChartFrame, darkTheme, extent, linePath, padDomain, useChartEnv, useLinearScale } from "santycharts";

function tickStr(n: number): string {
  if (!Number.isFinite(n)) return "";
  const a = Math.abs(n);
  if (a >= 100) return n.toFixed(0);
  return n.toFixed(1);
}

type Row = { hour: number; cpu: number; mem: number };

/** Two overlaid strokes—pattern from multi-series line notebooks in Observable D3. */
export function MultiSeriesLineDemo({ data }: { data: readonly Row[] }) {
  return (
    <ChartFrame height={260} theme={darkTheme} aria-label="Multi-series line comparison">
      <Painting data={data} />
    </ChartFrame>
  );
}

const Painting = memo(function Painting({ data }: { data: readonly Row[] }) {
  const xs = useMemo(() => data.map((d) => d.hour), [data]);
  const c1 = useMemo(() => data.map((d) => d.cpu), [data]);
  const c2 = useMemo(() => data.map((d) => d.mem), [data]);
  const ys = useMemo(() => [...c1, ...c2], [c1, c2]);

  const { layout, theme } = useChartEnv();
  const { innerWidth, innerHeight } = layout;

  const xd = useLinearScale(xs as number[], innerWidth, { pad: 0.02, inverted: false, domainOverride: null });
  const yCombined = extent(ys);
  const yDom = padDomain(yCombined[0] === yCombined[1] ? [yCombined[0] - 1, yCombined[0] + 1] : yCombined, 0.08);

  const yd = useLinearScale(ys, innerHeight, {
    pad: 0,
    inverted: true,
    domainOverride: yDom as [number, number],
  });

  const p1 = useMemo(
    () => xs.map((xv, i) => ({ px: xd.scale(xv), py: yd.scale(c1[i]!) })),
    [xs, c1, xd, yd]
  );
  const p2 = useMemo(
    () => xs.map((xv, i) => ({ px: xd.scale(xv), py: yd.scale(c2[i]!) })),
    [xs, c2, xd, yd]
  );

  const d1 = linePath(p1, "smooth");
  const d2 = linePath(p2, "smooth");

  const color1 = theme.series[0] ?? "#38bdf8";
  const color2 = theme.series[1] ?? "#fbbf24";

  const yTicks = useMemo(() => {
    const [a, b] = yd.domain as [number, number];
    const ticks: number[] = [];
    for (let i = 0; i <= 5; i++) ticks.push(a + (i / 5) * (b - a));
    return ticks;
  }, [yd.domain]);

  const xTicks = useMemo(() => {
    const [xa, xb] = xd.domain as [number, number];
    const ticks: number[] = [];
    const n = Math.min(6, Math.max(2, Math.floor(innerWidth / 80)));
    for (let i = 0; i < n; i++) {
      ticks.push(xa + (i / Math.max(n - 1, 1)) * (xb - xa));
    }
    return ticks;
  }, [xd.domain, innerWidth]);

  const xScale = xd.scale;

  return (
    <>
      {yTicks.map((t, i) => (
        <line key={`grid-${i}`} x1={0} x2={innerWidth} y1={yd.scale(t)} y2={yd.scale(t)} stroke={theme.grid} strokeWidth={1} />
      ))}
      <path d={d1} fill="none" stroke={color1} strokeWidth={2.5} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      <path d={d2} fill="none" stroke={color2} strokeWidth={2.5} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      <g fill={theme.muted} fontSize={11} textAnchor="end">
        {yTicks.map((t, i) => (
          <text key={`yt-${i}`} x={-8} y={yd.scale(t) + 4}>
            {tickStr(t)}
          </text>
        ))}
      </g>
      <g fill={theme.muted} fontSize={11} textAnchor="middle">
        {xTicks.map((t, i) => (
          <text key={`xt-${i}`} x={xScale(t)} y={innerHeight + 22}>
            {tickStr(t)}
          </text>
        ))}
      </g>
      <g fontSize={11}>
        <text x={innerWidth - 4} y={14} fill={color1} textAnchor="end">
          CPU
        </text>
        <text x={innerWidth - 4} y={28} fill={color2} textAnchor="end">
          Memory
        </text>
      </g>
    </>
  );
});
