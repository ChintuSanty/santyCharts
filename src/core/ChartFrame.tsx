import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
  type WheelEvent,
} from "react";
import type { BrushRange, ZoomRange } from "../interaction/types";
import type { ChartLayout, ChartMargin, PointerState, SantychartsTheme } from "./types";

export type ChartEnvValue = {
  layout: ChartLayout;
  theme: SantychartsTheme;
  pointer: PointerState;
  setPointer: (p: PointerState) => void;
  xDomain: ZoomRange | null;
  setXDomain: (d: ZoomRange | null) => void;
  brush: BrushRange | null;
  setBrush: (b: BrushRange | null) => void;
};

const Ctx = createContext<ChartEnvValue | null>(null);

export function useChartEnv(): ChartEnvValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("santycharts: useChartEnv must be used inside ChartFrame.");
  return v;
}

/** @public */
export const useChart = useChartEnv;

export type ChartFrameProps = {
  height: number;
  theme: SantychartsTheme;
  margin?: Partial<ChartMargin>;
  role?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  /** Stable id on the sizing div (listeners, export) */
  surfaceId?: string;
  /** Attach to the outer sizing div (integrations) */
  rootRef?: RefObject<HTMLDivElement | null>;
  /** Wheel / scroll (e.g. zoom) — capture on chart root */
  onWheel?: (e: WheelEvent<HTMLDivElement>) => void;
  /** HTML rendered above the SVG (tooltips — use pointer-events:none) */
  overlay?: ReactNode;
  children: ReactNode;
};

const DEFAULT_MARGIN: ChartMargin = { top: 16, right: 16, bottom: 40, left: 52 };

function measureMargin(p?: Partial<ChartMargin>): ChartMargin {
  return { ...DEFAULT_MARGIN, ...p };
}

export function ChartFrame({
  height,
  theme,
  margin: mProp,
  role = "img",
  "aria-label": ariaLabel = "Chart",
  "aria-labelledby": ariaLabelledby,
  overlay,
  onWheel,
  rootRef,
  surfaceId,
  children,
}: ChartFrameProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(320);
  const margin = useMemo(() => measureMargin(mProp), [mProp]);

  const layout = useMemo((): ChartLayout => {
    const innerWidth = Math.max(1, width - margin.left - margin.right);
    const innerHeight = Math.max(1, height - margin.top - margin.bottom);
    return { width, height, margin, innerWidth, innerHeight };
  }, [width, height, margin]);

  useMeasureWidth(wrapRef, setWidth);

  const [pointer, setPointerState] = useState<PointerState>({ x: 0, y: 0, active: false });
  const [xDomain, setXDomain] = useState<ZoomRange | null>(null);
  const [brush, setBrush] = useState<BrushRange | null>(null);

  const stableSetPointer = useCallback((p: PointerState) => setPointerState(p), []);
  const stableSetXDomain = useCallback((d: ZoomRange | null) => setXDomain(d), []);
  const stableSetBrush = useCallback((b: BrushRange | null) => setBrush(b), []);

  const env = useMemo(
    (): ChartEnvValue => ({
      layout,
      theme,
      pointer,
      setPointer: stableSetPointer,
      xDomain,
      setXDomain: stableSetXDomain,
      brush,
      setBrush: stableSetBrush,
    }),
    [layout, theme, pointer, stableSetPointer, xDomain, stableSetXDomain, brush, stableSetBrush]
  );

  return (
    <Ctx.Provider value={env}>
      <div
        id={surfaceId}
        ref={(node) => {
          wrapRef.current = node;
          if (rootRef) rootRef.current = node;
        }}
        className="santycharts-chart-frame"
        style={{
          width: "100%",
          height,
          position: "relative",
          fontFamily: theme.fontSans,
        }}
        onWheel={onWheel}
      >
        <svg
          width={layout.width}
          height={layout.height}
          role={role}
          aria-label={ariaLabelledby ? undefined : ariaLabel}
          aria-labelledby={ariaLabelledby}
          style={{
            display: "block",
            maxWidth: "100%",
            background: theme.background,
          }}
        >
          <g transform={`translate(${margin.left},${margin.top})`}>{children}</g>
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0, pointerEvents: "none" }}>
          {overlay}
        </div>
        <PointerFence />
      </div>
    </Ctx.Provider>
  );
}

function PointerFence() {
  const { layout, setPointer } = useChartEnv();
  const { margin, innerWidth, innerHeight } = layout;

  const move = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, active: boolean) => {
      const r = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      setPointer({
        x: clamp(x, 0, innerWidth),
        y: clamp(y, 0, innerHeight),
        active,
      });
    },
    [innerHeight, innerWidth, setPointer]
  );

  return (
    <div
      className="santycharts-pointer-fence"
      style={{
        position: "absolute",
        left: margin.left,
        top: margin.top,
        width: innerWidth,
        height: innerHeight,
        pointerEvents: "auto",
        touchAction: "none",
        zIndex: 2,
      }}
      tabIndex={0}
      aria-hidden
      onPointerEnter={(e) => move(e, true)}
      onPointerMove={(e) => move(e, true)}
      onPointerDown={(e) => {
        try {
          (e.target as HTMLElement).setPointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
        move(e, true);
      }}
      onPointerUp={(e) => move(e, true)}
      onPointerLeave={(e) => move(e, false)}
    />
  );
}

function clamp(n: number, a: number, b: number) {
  return Math.min(b, Math.max(a, n));
}

function useMeasureWidth(ref: React.RefObject<HTMLDivElement | null>, setW: (n: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w && w > 0) setW(Math.floor(w));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, setW]);
}
