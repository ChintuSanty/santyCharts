import "./styles.css";

export { ChartFrame, useChartEnv, useChart } from "./core/ChartFrame";
export type { ChartFrameProps, ChartEnvValue } from "./core/ChartFrame";

export type {
  ChartLayout,
  ChartMargin,
  DataRow,
  PointerState,
  SantychartsTheme,
  ThemeMode,
} from "./core/types";

export { darkTheme, lightTheme } from "./core/theme/presets";

export { extent, padDomain, linearScale, type LinearScale } from "./core/scales/linear";
export { bandScale, type BandScale } from "./core/scales/band";
export type { BrushRange, ZoomRange } from "./interaction/types";

export { rowsToNumericSeries } from "./core/data/coerce";

export { useLinearScale } from "./hooks/useScale";
export type { UseLinearScaleResult } from "./hooks/useScale";

export { bisectNearest, useNearestDatum } from "./hooks/useTooltip";

export { LineChart } from "./chart/line/LineChart";
export type { LineChartProps, LinePlugin } from "./chart/line/LineChart";

export type { LinePluginProps, LineSeriesPayload } from "./chart/line/pluginTypes";
export { composeLinePlugins } from "./chart/line/pluginTypes";

export { LineCanvas } from "./chart/line/LineCanvas";

export { linePath, areaClosedPath } from "./chart/primitives/pathLine";

export { AreaChart } from "./chart/area/AreaChart";
export type { AreaChartProps } from "./chart/area/AreaChart";

export { ScatterChart } from "./chart/scatter/ScatterChart";
export type { ScatterChartProps } from "./chart/scatter/ScatterChart";

export { HorizontalBarChart } from "./chart/bar/HorizontalBarChart";
export type { HorizontalBarChartProps } from "./chart/bar/HorizontalBarChart";

export { createTooltipPlugin, createTooltipPlugin as tooltipPlugin } from "./chart/line/plugins/TooltipPlugin";
export type { TooltipPluginOptions } from "./chart/line/plugins/TooltipPlugin";

export { BarChart } from "./chart/bar/BarChart";
export type { BarChartProps } from "./chart/bar/BarChart";

export { PieChart } from "./chart/pie/PieChart";
export type { PieChartProps } from "./chart/pie/PieChart";

export { serializeSvgElement, exportSvgDownload, rasterizeSvgToPngBlob } from "./export/exportChart";

export { registerWebGlRendererPlaceholder } from "./webgl/registerWebGl";

export { RingFloatBuffer } from "./streaming/buffer";

export { pluginRegistry } from "./plugins/registry";
