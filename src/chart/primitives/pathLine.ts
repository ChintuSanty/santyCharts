/** Closed path: top edge (`linePath`) then down to baseline and back ( Observable / D3-style area ). */
export function areaClosedPath(
  points: readonly { px: number; py: number }[],
  mode: "linear" | "smooth",
  baselineY: number
): string {
  const top = linePath(points, mode);
  if (points.length === 0 || !top) return "";
  const first = points[0]!;
  const last = points[points.length - 1]!;
  return `${top} L ${last.px} ${baselineY} L ${first.px} ${baselineY} Z`;
}

/** Build SVG path through points in pixel space. */
export function linePath(points: readonly { px: number; py: number }[], mode: "linear" | "smooth"): string {
  if (points.length === 0) return "";
  const [p0, ...rest] = points;
  if (!p0) return "";
  let d = `M ${p0.px} ${p0.py}`;
  if (mode === "linear" || rest.length === 0) {
    rest.forEach((p) => {
      d += ` L ${p.px} ${p.py}`;
    });
    return d;
  }
  const all = [p0, ...rest];
  for (let i = 0; i < all.length - 1; i++) {
    const a = all[i]!;
    const b = all[i + 1]!;
    const cx = (a.px + b.px) / 2;
    d += ` C ${cx} ${a.py}, ${cx} ${b.py}, ${b.px} ${b.py}`;
  }
  return d;
}
