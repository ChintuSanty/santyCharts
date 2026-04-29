# santycharts

Published from the [**santyCharts** repository](https://github.com/ChintuSanty/santyCharts) on GitHub.

Production-oriented React chart primitives: **SVG-first** drawing, **Canvas** for dense series, pluggable overlays (tooltip, legends), accessibility-minded defaults, and **TypeScript** throughout. Ships **line, area, scatter/bubble, vertical & horizontal bar, and pie/donut** components. Compared to imperative **D3** or config-driven **Chart.js**, you stay in React trees with explicit **`xKey` / `yKey` (and similar) mappings** instead of assembling selections or battling global chart instances.

```bash
npm install santycharts
```

```tsx
import { LineChart } from "santycharts";
import "santycharts/styles.css";

export function Sparkline() {
  return (
    <LineChart
      height={220}
      xKey="day"
      yKey="sessions"
      data={[
        { day: 1, sessions: 12 },
        { day: 2, sessions: 18 },
        { day: 3, sessions: 15 },
      ]}
      smooth
    />
  );
}
```

## Highlights

| Feature | santycharts | D3 | Chart.js |
| --- | --- | --- | --- |
| Mental model | Declarative React props + typed rows | Low-level imperative selections | Stateful chart objects + configs |
| Tree updates | Fits idiomatic reconciliation | Requires enter/update/exit care | Plugins + chart.destroy churn |
| TypeScript | First-class generics on row keys | Community typings | Adequate, config-heavy |
| Render targets | SVG + optional Canvas2D cutoff | Fully manual | Canvas by default |

## Observable D3 gallery parity (examples)

The **`examples/d3-gallery`** Vite app walks chart families that appear in the [Observable D3 gallery](https://observablehq.com/@d3/gallery)—lines, areas, bars (incl. histogram-style bins), scatter & bubble, radial slices, plus notes on maps/hierarchies/networks that need extra layout code.

```bash
npm run gallery:dev
```

Browse the source under `examples/d3-gallery/src/` for copy-pasteable demos wired to the library entry point.

## Scripts in this repo

| Command | Purpose |
| --- | --- |
| `npm run build` | Library bundles + declaration roll-up |
| `npm run test` | Vitest unit suites |
| `npm run storybook` | Interactive docs for components |
| `npm run examples:build` | Build **all** Vite examples (`examples/demo` + `examples/d3-gallery`) |
| `npm run demo:dev` | Minimal Vite example app (`examples/demo`) |
| `npm run gallery:dev` | [D3 gallery](https://observablehq.com/@d3/gallery)-style walkthrough (`examples/d3-gallery`) |
| `npm run website:dev` | Marketing/doc site |

## Plugins & hooks

- **Line plugins** expose overlay slots — use `createTooltipPlugin()` (`tooltipPlugin` alias) for baseline HTML tooltips atop the framing layer.
- **`useChart` / `useChartEnv`** read layout, theme, and pointer state emitted by `ChartFrame` (composed automatically by each chart wrapper).
- **Scales**: `linearScale`, `bandScale`, `extent`, `padDomain` exported for bespoke SVG overlays.

## Tooling assumptions

Peers: `react`, `react-dom` (supporting 17, 18, or 19). Styles ship as `import "santycharts/styles.css";` beside the bundle.

## Roadmap stubs

Experimental **WebGL** registration placeholder and **streaming buffers** scaffold live beside the charts for integrations that layer custom renderers beyond Canvas.

---

MIT — see repository root for licensing details.
