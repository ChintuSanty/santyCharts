import {
  AreaChart,
  BarChart,
  HorizontalBarChart,
  LineChart,
  PieChart,
  ScatterChart,
  darkTheme,
} from "santycharts";
import type { CSSProperties, ReactNode } from "react";
import {
  concurrentMetrics,
  donutBrowsers,
  irisStyleDots,
  letterFrequency,
  radialStackSlices,
  randomWalk,
  reactionMsBins,
  temperatureCurve,
} from "./data/galleryData";
import { MultiSeriesLineDemo } from "./charts/MultiSeriesLine";

const shell: CSSProperties = {
  minHeight: "100vh",
  background: "#0b1220",
  color: "#e2e8f0",
  fontFamily: 'ui-sans-serif, system-ui, "Segoe UI", sans-serif',
};

const card: CSSProperties = {
  background: "rgba(15, 23, 42, 0.65)",
  border: "1px solid rgba(148, 163, 184, 0.25)",
  borderRadius: 12,
  overflow: "hidden",
  marginBottom: 16,
};

const ref =
  "https://observablehq.com/@d3/gallery?utm_source=d3js-org&utm_medium=hero&utm_campaign=try-observable";

function Section({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <section style={{ marginBottom: 56 }}>
      <p style={{ margin: "0 0 6px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#94a3b8" }}>
        {eyebrow}
      </p>
      <h2 style={{ margin: "0 0 10px", fontSize: 22 }}>{title}</h2>
      <p style={{ margin: "0 0 18px", maxWidth: 720, color: "#cbd5e1", lineHeight: 1.55 }}>{lead}</p>
      {children}
    </section>
  );
}

function Placeholder({ title, body }: { title: string; body: string }) {
  return (
    <div style={{ ...card, padding: 20 }}>
      <h3 style={{ margin: "0 0 8px", fontSize: 15 }}>{title}</h3>
      <p style={{ margin: 0, fontSize: 14, color: "#94a3b8", lineHeight: 1.5 }}>{body}</p>
    </div>
  );
}

export default function App() {
  return (
    <div style={shell}>
      <header style={{ padding: "32px 24px 8px", maxWidth: 1040, margin: "0 auto" }}>
        <h1 style={{ margin: "0 0 12px", fontSize: 32, fontWeight: 700 }}>santycharts · D3 gallery analogues</h1>
        <p style={{ margin: 0, maxWidth: 820, color: "#cbd5e1", lineHeight: 1.6 }}>
          These examples mirror the families in the{" "}
          <a href={ref} style={{ color: "#38bdf8" }} target="_blank" rel="noreferrer">
            Observable D3 gallery
          </a>{" "}
          (lines, areas, bars, dots, radial, analysis). They are built with declarative React components—no imperative{" "}
          <code style={{ color: "#fbbf24" }}>d3.select</code> calls—while reusing the same statistical shapes (scales, paths, arcs).
        </p>
      </header>

      <main style={{ padding: "12px 24px 64px", maxWidth: 1040, margin: "0 auto" }}>
        <Section
          eyebrow="Lines"
          title="Line & multi-line"
          lead="Single-series line charts and smooth curves match the line gallery entries; multiple series use two strokes in one frame."
        >
          <div style={card}>
            <LineChart
              theme="dark"
              height={260}
              data={randomWalk}
              xKey="step"
              yKey="value"
              smooth
              color={darkTheme.series[0]}
            />
          </div>
          <div style={card}>
            <MultiSeriesLineDemo data={concurrentMetrics} />
          </div>
        </Section>

        <Section
          eyebrow="Areas"
          title="Area chart"
          lead="Filled region with a stroke on top follows the ‘area chart’ and stream-style silhouettes from the areas bucket—here a single series with transparency."
        >
          <div style={card}>
            <AreaChart
              theme="dark"
              height={260}
              data={temperatureCurve}
              xKey="day"
              yKey="temp"
              smooth
              fill="#38bdf8"
              stroke="#7dd3fc"
            />
          </div>
        </Section>

        <Section
          eyebrow="Bars"
          title="Bars, histogram, horizontal"
          lead="Vertical bars for categories, histograms as pre-binned bar series, and horizontal bars analogous to Observable’s bar variants."
        >
          <div style={card}>
            <BarChart
              theme="dark"
              height={280}
              data={[...letterFrequency]}
              categoryKey="letter"
              valueKey="f"
              color="#a78bfa"
            />
          </div>
          <div style={card}>
            <BarChart
              theme="dark"
              height={260}
              data={reactionMsBins}
              categoryKey="bin"
              valueKey="count"
              color="#34d399"
            />
          </div>
          <div style={card}>
            <HorizontalBarChart
              theme="dark"
              height={300}
              data={[...letterFrequency].slice(0, 6).map((d) => ({
                letter: d.letter,
                f: d.f,
              }))}
              categoryKey="letter"
              valueKey="f"
              color="#fb7185"
            />
          </div>
        </Section>

        <Section
          eyebrow="Dots"
          title="Scatter & bubble"
          lead="Cartesian scatterplots and bubble encodings (size channel) cover the ‘dots’ portion of the gallery—great for correlation views."
        >
          <div style={card}>
            <ScatterChart
              theme="dark"
              height={280}
              data={irisStyleDots}
              xKey="petalRatio"
              yKey="sepalRatio"
              dotRadius={5}
              color="#f472b6"
            />
          </div>
          <div style={card}>
            <ScatterChart
              theme="dark"
              height={280}
              data={irisStyleDots}
              xKey="petalRatio"
              yKey="sepalRatio"
              rKey="mass"
              color="#22d3ee"
              minBubbleRadius={3}
              maxBubbleRadius={16}
            />
          </div>
        </Section>

        <Section
          eyebrow="Radial"
          title="Pie & donut"
          lead="Part-to-whole and donut charts align with the radial gallery—arc geometry is expressed as SVG paths instead of d3.arc selections."
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            <div style={card}>
              <PieChart
                theme="dark"
                height={280}
                data={radialStackSlices}
                labelKey="region"
                valueKey="value"
                innerRadiusRatio={0}
                showLegend
              />
            </div>
            <div style={card}>
              <PieChart
                theme="dark"
                height={280}
                data={donutBrowsers}
                labelKey="browser"
                valueKey="share"
                innerRadiusRatio={0.52}
                showLegend
              />
            </div>
          </div>
        </Section>

        <Section
          eyebrow="Broader gallery"
          title="Where santycharts stops (for now)"
          lead="Observable’s D3 pages also include hierarchies (treemap, sunburst), networks (force, Sankey), geospatial projections, and advanced interaction—those need dedicated layouts beyond this core package."
        >
          <div style={{ display: "grid", gap: 12 }}>
            <Placeholder
              title="Maps & geo"
              body="Choropleths and geographic paths need projected geometry (e.g. topojson) and are not bundled here—pair santycharts scales with your map data when you need geo."
            />
            <Placeholder
              title="Networks & hierarchies"
              body="Force simulations, trees, and Sankey require graph layout engines. Use D3’s force or hierarchy modules for positions, then render nodes with React if you need custom DOM."
            />
            <Placeholder
              title="Stacked / stream / ridgeline"
              body="Layered areas and joy plots need per-layer baselines; stack transforms (d3.stack) can feed future Area extensions or custom ChartFrame children."
            />
          </div>
        </Section>
      </main>

      <footer style={{ padding: "0 24px 40px", maxWidth: 1040, margin: "0 auto", fontSize: 13, color: "#64748b" }}>
        Gallery reference:{" "}
        <a href={ref} style={{ color: "#38bdf8" }} target="_blank" rel="noreferrer">
          observablehq.com/@d3/gallery
        </a>
      </footer>
    </div>
  );
}
