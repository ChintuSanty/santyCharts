import type { DataRow } from "../types";

export function toNumber(val: unknown, index: number): number {
  if (typeof val === "number") return val;
  if (val instanceof Date) return val.getTime();
  if (typeof val === "string") {
    const n = Number(val);
    return Number.isFinite(n) ? n : index;
  }
  return index;
}

export function rowsToNumericSeries<T extends DataRow>(
  rows: readonly T[],
  xKey: keyof T & string,
  yKey: keyof T & string
): { xs: number[]; ys: number[]; tuples: readonly T[] } {
  const xs: number[] = [];
  const ys: number[] = [];
  let i = 0;
  for (const row of rows) {
    xs.push(toNumber(row[xKey], i));
    const yv = row[yKey];
    ys.push(typeof yv === "number" ? yv : Number(yv) || 0);
    i += 1;
  }
  return { xs, ys, tuples: rows };
}
