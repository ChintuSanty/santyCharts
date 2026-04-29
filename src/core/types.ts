/** Layout insets for the plot area (inside the SVG). */

export type ChartMargin = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

export type ChartLayout = {
  width: number;
  height: number;
  margin: ChartMargin;
  innerWidth: number;
  innerHeight: number;
};

export type ThemeMode = "light" | "dark";

export type SantychartsTheme = {
  mode: ThemeMode;
  background: string;
  foreground: string;
  muted: string;
  grid: string;
  axis: string;
  accent: string;
  series: readonly string[];
  fontSans: string;
};

export type DataRow = Record<string, unknown>;

export type PointerState = {
  /** Pixel X/Y relative to plot inner area (top-left of inner box). */
  x: number;
  y: number;
  /** Pointer is actively over the capture layer */
  active: boolean;
};


