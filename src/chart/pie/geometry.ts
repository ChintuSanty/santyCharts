export type PieSlice = {
  startAngle: number;
  endAngle: number;
  padAngle: number;
};

export function arcPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const x0 = cx + r * Math.cos(startAngle);
  const y0 = cy + r * Math.sin(startAngle);
  const x1 = cx + r * Math.cos(endAngle);
  const y1 = cy + r * Math.sin(endAngle);
  const large = endAngle - startAngle <= Math.PI ? 0 : 1;
  return `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} Z`;
}

export function donutArcPath(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startAngle: number,
  endAngle: number
): string {
  const x0 = cx + rOuter * Math.cos(startAngle);
  const y0 = cy + rOuter * Math.sin(startAngle);
  const x1 = cx + rOuter * Math.cos(endAngle);
  const y1 = cy + rOuter * Math.sin(endAngle);
  const x2 = cx + rInner * Math.cos(endAngle);
  const y2 = cy + rInner * Math.sin(endAngle);
  const x3 = cx + rInner * Math.cos(startAngle);
  const y3 = cy + rInner * Math.sin(startAngle);
  const large = endAngle - startAngle <= Math.PI ? 0 : 1;
  return [`M ${x0} ${y0}`, `A ${rOuter} ${rOuter} 0 ${large} 1 ${x1} ${y1}`, `L ${x2} ${y2}`, `A ${rInner} ${rInner} 0 ${large} 0 ${x3} ${y3}`, "Z"].join(" ");
}
