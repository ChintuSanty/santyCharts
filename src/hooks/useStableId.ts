import { useRef } from "react";

let next = 0;

/** Stable unique id per component instance — works React 17+ without `useId`. */
export function useStableId(prefix = "sg"): string {
  const ref = useRef<string | null>(null);
  if (ref.current === null) ref.current = `${prefix}-${++next}`;
  return ref.current;
}
