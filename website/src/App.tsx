import { BarChart, LineChart, PieChart } from "santycharts";
import { CodeBlock } from "./components/CodeBlock";

function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="font-mono set-text-13 background-slate-200 color-slate-900 add-padding-x-6 add-padding-y-2 round-corners-4 text-break-word">
      {children}
    </code>
  );
}

const installSnippet = `npm install santycharts`;

const setupSnippet = `// app entry or layout (once)
import "santycharts/styles.css";`;

const quickStart = `import { LineChart } from "santycharts";

export function Trend() {
  return (
    <LineChart
      height={280}
      xKey="x"
      yKey="y"
      data={[
        { x: 0, y: 4 },
        { x: 1, y: 9 },
        { x: 2, y: 5 },
      ]}
      smooth
    />
  );
}`;

const lineData = [
  { x: 0, y: 3 },
  { x: 1, y: 7 },
  { x: 2, y: 5 },
  { x: 3, y: 9 },
  { x: 4, y: 6 },
];

const barData = [
  { label: "Alpha", value: 42 },
  { label: "Beta", value: 28 },
  { label: "Gamma", value: 35 },
];

const pieData = [
  { label: "Chrome", value: 48 },
  { label: "Safari", value: 32 },
  { label: "Firefox", value: 14 },
  { label: "Other", value: 6 },
];

const shellClass = "width-full center-margin add-padding-x-20 add-padding-bottom-80";

export default function App() {
  return (
    <>
      <header className="position-sticky pin-top-0 z-40 backdrop-blur-lg background-white add-border-b-1 border-color-stone-200">
        <div className="make-flex flex-wrap justify-between align-center gap-16 add-padding-y-12 add-padding-x-20 width-full center-margin" style={{ maxWidth: 980 }}>
          <a href="#" className="make-flex align-center gap-12 set-text-18 text-bold color-slate-900 text-no-underline on-hover:color-blue-700">
            <span className="round-corners-10 background-slate-900 make-flex align-center justify-center" style={{ width: 40, height: 40 }} aria-hidden>
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                <path stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" d="M8 22V10M16 22V6M24 22v-8" />
              </svg>
            </span>
            santycharts
          </a>
          <nav className="make-flex flex-wrap gap-12 gap-20" aria-label="Page">
            <a className="color-slate-600 text-medium text-no-underline on-hover:color-blue-700 on-hover:text-underline" href="#install">
              Install
            </a>
            <a className="color-slate-600 text-medium text-no-underline on-hover:color-blue-700 on-hover:text-underline" href="#how-it-works">
              How it works
            </a>
            <a className="color-slate-600 text-medium text-no-underline on-hover:color-blue-700 on-hover:text-underline" href="#examples">
              Examples
            </a>
            <a className="color-slate-600 text-medium text-no-underline on-hover:color-blue-700 on-hover:text-underline" href="#api">
              API
            </a>
          </nav>
        </div>
      </header>

      <div className={shellClass} style={{ maxWidth: 980 }}>
        <section className="scroll-margin-top-64 add-padding-top-48" aria-labelledby="hero-title">
          <h1 className="set-text-40 text-bold color-slate-900 add-margin-bottom-16 line-height-tight" id="hero-title">
            React charts without D3 or Chart.js
          </h1>
          <p className="set-max-width-prose set-text-19 color-slate-600 add-margin-bottom-20">
            <strong className="color-slate-800">santycharts</strong> ships SVG-first line, bar, and pie charts with a declarative React API (field keys on your rows).
            Themes, plugins, scaling helpers, optional canvas for dense series, export utilities — peers React 17, 18, and 19.
          </p>
          <div className="make-flex flex-wrap gap-8 add-margin-bottom-24">
            <span className="set-text-12 text-semibold add-padding-x-12 add-padding-y-6 round-corners-full background-white add-border-1 border-color-stone-300 color-slate-600">
              SVG + optional canvas
            </span>
            <span className="set-text-12 text-semibold add-padding-x-12 add-padding-y-6 round-corners-full background-white add-border-1 border-color-stone-300 color-slate-600">
              TypeScript · ESM · CJS
            </span>
            <span className="set-text-12 text-semibold add-padding-x-12 add-padding-y-6 round-corners-full background-white add-border-1 border-color-stone-300 color-slate-600">
              Peers: react &amp; react-dom
            </span>
          </div>
          <CodeBlock label="Quick install">{installSnippet}</CodeBlock>
        </section>

        <section id="install" className="scroll-margin-top-64" aria-labelledby="install-title">
          <h2
            className="set-text-26 text-bold color-slate-900 add-margin-top-56 add-margin-bottom-16 add-padding-bottom-8 add-border-b-1 border-color-stone-200 line-height-tight"
            id="install-title"
          >
            Install and set up
          </h2>
          <p className="set-max-width-prose color-slate-700 add-margin-bottom-16">
            Add the package to any React app (Create React App, Vite, Next.js client components, etc.). Charts render like any other browser UI — no imperative D3 pipelines.
          </p>
          <CodeBlock label="Terminal">{installSnippet}</CodeBlock>
          <p className="set-max-width-prose color-slate-700 add-margin-bottom-16">
            Import styles once so built-in typography and chrome match the presets:
          </p>
          <CodeBlock label="Your app entry">{setupSnippet}</CodeBlock>
          <p className="set-max-width-prose color-slate-700 add-margin-bottom-16">
            Tree-shaking keeps unused pieces out of your bundle; scales and paths ship as small TypeScript utilities without pulling D3 or Chart.js.
          </p>
        </section>

        <section id="how-it-works" className="scroll-margin-top-64" aria-labelledby="how-title">
          <h2
            className="set-text-26 text-bold color-slate-900 add-margin-top-56 add-margin-bottom-16 add-padding-bottom-8 add-border-b-1 border-color-stone-200 line-height-tight"
            id="how-title"
          >
            How it works
          </h2>
          <p className="set-max-width-prose color-slate-700 add-margin-bottom-16">
            Each exported chart mounts an internal sizing frame (<InlineCode>ChartFrame</InlineCode>) that measures width with{" "}
            <InlineCode>ResizeObserver</InlineCode>, applies margins, and exposes layout + theme via context to painting layers — so you compose{" "}
            <InlineCode>LineChart</InlineCode>, plugins, overlays, etc. declaratively rather than juggling absolute SVG coordinates manually.
          </p>

          <div className="add-padding-24 background-stone-100 round-corners-12 add-border-1 border-color-stone-200 add-margin-bottom-24 add-shadow-sm">
            <div className="make-grid grid-cols-2 gap-16">
              <div className="background-white round-corners-10 add-border-1 border-color-stone-200 add-padding-16 text-center set-text-15 color-slate-700">
                <strong className="make-block color-blue-700 set-text-11 text-uppercase letter-space-widest add-margin-bottom-8">Data</strong>
                Typed rows · xKey/yKey
              </div>
              <div className="background-white round-corners-10 add-border-1 border-color-stone-200 add-padding-16 text-center set-text-15 color-slate-700">
                <strong className="make-block color-blue-700 set-text-11 text-uppercase letter-space-widest add-margin-bottom-8">Scales</strong>
                Linear · band helpers
              </div>
              <div className="background-white round-corners-10 add-border-1 border-color-stone-200 add-padding-16 text-center set-text-15 color-slate-700">
                <strong className="make-block color-blue-700 set-text-11 text-uppercase letter-space-widest add-margin-bottom-8">Layers</strong>
                SVG paths · canvas fallback
              </div>
              <div className="background-white round-corners-10 add-border-1 border-color-stone-200 add-padding-16 text-center set-text-15 color-slate-700">
                <strong className="make-block color-blue-700 set-text-11 text-uppercase letter-space-widest add-margin-bottom-8">Interact</strong>
                Crosshair · wheel zoom hooks
              </div>
            </div>
          </div>

          <ul className="set-max-width-prose color-slate-700 add-padding-left-20 add-margin-0">
            <li className="add-margin-bottom-10">
              <strong className="color-slate-900">LineChart</strong> binds any numeric/string X field with <InlineCode>xKey</InlineCode> /
              numeric <InlineCode>yKey</InlineCode>; smooth mode uses midpoint cubics across samples; optional canvas renders very large datasets.
            </li>
            <li className="add-margin-bottom-10">
              <strong className="color-slate-900">BarChart</strong> lays out categories via a band scale and linear Y from padded numeric extents — bars fill from zero.
            </li>
            <li>
              <strong className="color-slate-900">PieChart</strong> derives arc spans from summed values; donut mode uses <InlineCode>innerRadiusRatio</InlineCode>.
            </li>
          </ul>
        </section>

        <section id="examples" className="scroll-margin-top-64" aria-labelledby="examples-title">
          <h2
            className="set-text-26 text-bold color-slate-900 add-margin-top-56 add-margin-bottom-16 add-padding-bottom-8 add-border-b-1 border-color-stone-200 line-height-tight"
            id="examples-title"
          >
            Examples
          </h2>
          <p className="set-max-width-prose color-slate-700 add-margin-bottom-16">These previews import the sources from this repository — paste the snippets into your app alongside the stylesheet.</p>

          <h3 className="set-text-18 text-semibold color-slate-800 add-margin-top-32 add-margin-bottom-12">Line chart</h3>
          <div className="round-corners-10 overflow-hidden add-border-1 border-color-stone-200 background-white add-shadow-sm add-margin-bottom-8">
            <LineChart data={lineData} xKey="x" yKey="y" height={260} smooth />
          </div>
          <CodeBlock label="Example — LineChart">{quickStart}</CodeBlock>

          <h3 className="set-text-18 text-semibold color-slate-800 add-margin-top-32 add-margin-bottom-12">Bar chart</h3>
          <div className="round-corners-10 overflow-hidden add-border-1 border-color-stone-200 background-white add-shadow-sm add-margin-bottom-8">
            <BarChart data={barData} categoryKey="label" valueKey="value" height={260} />
          </div>
          <CodeBlock label="Example — BarChart">{`import { BarChart } from "santycharts";

const data = [
  { label: "Alpha", value: 42 },
  { label: "Beta", value: 28 },
  { label: "Gamma", value: 35 },
];

export function Bars() {
  return <BarChart data={data} categoryKey="label" valueKey="value" height={260} />;
}`}</CodeBlock>

          <h3 className="set-text-18 text-semibold color-slate-800 add-margin-top-32 add-margin-bottom-12">Pie / donut</h3>
          <div className="round-corners-10 overflow-hidden add-border-1 border-color-stone-200 background-white add-shadow-sm add-margin-bottom-8">
            <PieChart data={pieData} labelKey="label" valueKey="value" innerRadiusRatio={0.42} height={300} />
          </div>
          <CodeBlock label="Example — PieChart">{`import { PieChart } from "santycharts";

export function Shares() {
  return (
    <PieChart
      height={300}
      labelKey="label"
      valueKey="value"
      innerRadiusRatio={0.42}
      data={[
        { label: "Chrome", value: 48 },
        { label: "Safari", value: 32 },
        { label: "Firefox", value: 14 },
        { label: "Other", value: 6 },
      ]}
    />
  );
}`}</CodeBlock>
        </section>

        <section id="api" className="scroll-margin-top-64" aria-labelledby="api-title">
          <h2
            className="set-text-26 text-bold color-slate-900 add-margin-top-56 add-margin-bottom-16 add-padding-bottom-8 add-border-b-1 border-color-stone-200 line-height-tight"
            id="api-title"
          >
            API overview
          </h2>

          <h3 className="set-text-18 text-semibold color-slate-800 add-margin-top-28 add-margin-bottom-12">LineChart</h3>
          <div className="overflow-x-auto width-full add-margin-bottom-24">
            <table className="make-table style-bordered">
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">data</code>
                  </td>
                  <td>Rows with fields referenced by keys below.</td>
                </tr>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">xKey</code>, <code className="font-mono set-text-14">yKey</code>
                  </td>
                  <td>Field names mapped to plotting dimensions (numbers coerced as needed).</td>
                </tr>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">height?</code>
                  </td>
                  <td>Outer frame height in pixels when you need to override defaults.</td>
                </tr>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">smooth?</code>
                  </td>
                  <td>Bezier-smoothed stroke instead of linear segments.</td>
                </tr>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">plugins?</code>
                  </td>
                  <td>
                    Compose tooltip/legend overlays using <InlineCode>LinePlugin</InlineCode>; see <InlineCode>createTooltipPlugin</InlineCode>.
                  </td>
                </tr>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">canvasThreshold?</code>
                  </td>
                  <td>Automatically switches to Canvas2D strokes when sample count crosses the threshold.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="set-text-18 text-semibold color-slate-800 add-margin-top-28 add-margin-bottom-12">BarChart</h3>
          <div className="overflow-x-auto width-full add-margin-bottom-24">
            <table className="make-table style-bordered">
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">data</code>
                  </td>
                  <td>Category rows keyed by props below.</td>
                </tr>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">categoryKey</code>, <code className="font-mono set-text-14">valueKey</code>
                  </td>
                  <td>Maps label position and magnitude.</td>
                </tr>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">color?</code>, <code className="font-mono set-text-14">theme?</code>
                  </td>
                  <td>Stroke fill override and preset selection.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="set-text-18 text-semibold color-slate-800 add-margin-top-28 add-margin-bottom-12">PieChart</h3>
          <div className="overflow-x-auto width-full add-margin-bottom-24">
            <table className="make-table style-bordered">
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">data</code>
                  </td>
                  <td>Slices sized by summed positive values.</td>
                </tr>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">labelKey</code>, <code className="font-mono set-text-14">valueKey</code>
                  </td>
                  <td>Legend + wedge math bindings.</td>
                </tr>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">innerRadiusRatio?</code>
                  </td>
                  <td>0 = solid pie; &gt;0 yields a donut proportional to radius.</td>
                </tr>
                <tr>
                  <td>
                    <code className="font-mono set-text-14">showLegend?</code>
                  </td>
                  <td>Legend toggle (defaults to on).</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="set-max-width-prose color-slate-700 add-margin-bottom-16">
            Low-level helpers <InlineCode>linearScale</InlineCode>, <InlineCode>bandScale</InlineCode>, <InlineCode>extent</InlineCode>, and{" "}
            <InlineCode>padDomain</InlineCode> are exported for bespoke SVG overlays or custom plugins.
          </p>
        </section>

        <footer className="set-text-15 color-slate-600 add-margin-top-56 add-padding-top-24 add-border-top-1 border-color-stone-200">
          <p className="set-max-width-prose add-margin-0">
            MIT · Peer React 17–19 — see package <InlineCode>peerDependencies</InlineCode>. Run this site from{" "}
            <InlineCode>website/</InlineCode> with <InlineCode>npm install</InlineCode> then <InlineCode>npm run dev</InlineCode>.
          </p>
        </footer>
      </div>
    </>
  );
}
