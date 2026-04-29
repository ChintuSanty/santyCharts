import { useEffect, useState, type RefObject } from "react";

export type Size = { width: number; height: number };

export function useContainerSize<T extends HTMLElement>(ref: RefObject<T | null>): number {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w !== undefined && w > 0) setWidth(Math.floor(w));
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  return width;
}
