/** Compact tick label for axis numbers. */
export function formatTick(n: number): string {
  if (!Number.isFinite(n)) return "";
  const a = Math.abs(n);
  if (a >= 1e6 || (a > 0 && a < 0.001)) return n.toExponential(1);
  if (a >= 1000) return n.toFixed(0);
  if (a >= 100) return n.toFixed(1);
  if (a >= 10) return n.toFixed(1);
  return Number.isInteger(n) ? String(n) : n.toFixed(2);
}
