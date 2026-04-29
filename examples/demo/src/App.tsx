import {
  AreaChart,
  BarChart,
  HorizontalBarChart,
  LineChart,
  PieChart,
  ScatterChart,
  createTooltipPlugin,
} from "santycharts";

const line = Array.from({ length: 48 }, (_, i) => ({
  t: i,
  v: Math.sin(i / 6) * 30 + 50 + i * 0.2,
}));

const area = Array.from({ length: 36 }, (_, i) => ({
  day: i,
  temp: 12 + Math.sin(i / 5) * 5 + i * 0.05,
}));

const bars = [
  { label: "East", value: 64 },
  { label: "West", value: 46 },
  { label: "North", value: 52 },
  { label: "South", value: 38 },
];

const horizBars = bars.map((r) => ({ cat: `${r.label} region`, magnitude: r.value }));

const scatter = Array.from({ length: 42 }, (_, i) => ({
  x: Number((Math.random() * 80 + 10).toFixed(1)),
  y: Number((Math.random() * 80 + 10).toFixed(1)),
  w: Number((Math.random() * 20 + 4).toFixed(1)),
}));

const pie = [
  { label: "A", value: 32 },
  { label: "B", value: 24 },
  { label: "C", value: 18 },
  { label: "D", value: 12 },
];

export default function App() {
  return (
    <div style={{ padding: 24, maxWidth: 960, margin: "0 auto", color: "#e2e8f0", background: "#0f172a", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 22, marginBottom: 8 }}>santycharts demo</h1>
      <p style={{ marginTop: 0, opacity: 0.85 }}>All bundled chart components (React + santycharts from source).</p>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 16 }}>Line</h2>
        <LineChart
          height={260}
          data={line}
          xKey="t"
          yKey="v"
          smooth
          theme="dark"
          plugins={[createTooltipPlugin()]}
        />
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 16 }}>Area</h2>
        <AreaChart height={240} theme="dark" data={area} xKey="day" yKey="temp" smooth fill="#38bdf8" stroke="#bae6fd" />
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 16 }}>Bars (vertical)</h2>
        <BarChart height={240} data={bars} categoryKey="label" valueKey="value" theme="dark" />
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 16 }}>Bars (horizontal)</h2>
        <HorizontalBarChart height={280} data={horizBars} categoryKey="cat" valueKey="magnitude" theme="dark" />
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 16 }}>Scatter · bubble</h2>
        <ScatterChart
          theme="dark"
          height={260}
          data={scatter}
          xKey="x"
          yKey="y"
          rKey="w"
          color="#34d399"
          minBubbleRadius={3}
          maxBubbleRadius={14}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 16 }}>Pie / donut</h2>
        <PieChart height={260} data={pie} labelKey="label" valueKey="value" innerRadiusRatio={0.38} theme="dark" />
      </section>
    </div>
  );
}
