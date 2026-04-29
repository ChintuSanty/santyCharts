import type { CSSProperties, ReactNode } from "react";

/** Margins inside the SVG (plot area sits inside these insets). */
export type ChartMargin = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

export type ChartTheme = {
  background: string;
  grid: string;
  axis: string;
  text: string;
  palette: string[];
};

export type ChartLayout = {
  width: number;
  height: number;
  margin: ChartMargin;
  innerWidth: number;
  innerHeight: number;
};

export type ChartContainerProps = {
  /** Fixed height (px). Width follows parent when `fullWidth` is true. */
  height: number;
  /** Stretch to 100% of parent width when true (default true). */
  fullWidth?: boolean;
  margin?: Partial<ChartMargin>;
  theme?: Partial<ChartTheme>;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export type DataPointXY = {
  x: number | string;
  y: number;
};
