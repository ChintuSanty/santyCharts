/** Sample datasets echoing common [Observable D3 gallery](https://observablehq.com/@d3/gallery) categories. */

/** English-like letter frequencies (readable bar / horizontal bar demos). */
export const letterFrequency = [
  { letter: "E", f: 12.7 },
  { letter: "T", f: 9.1 },
  { letter: "A", f: 8.2 },
  { letter: "O", f: 7.5 },
  { letter: "I", f: 7.0 },
  { letter: "N", f: 6.7 },
  { letter: "S", f: 6.3 },
  { letter: "R", f: 6.0 },
  { letter: "H", f: 5.9 },
  { letter: "D", f: 4.3 },
] as const;

/** Smooth series for line + area demos. */
export const temperatureCurve = Array.from({ length: 48 }, (_, i) => ({
  day: i,
  temp: Math.sin(i / 5) * 6 + 14 + i * 0.08,
}));

/** Random walk for line chart “noise”. */
export const randomWalk = (() => {
  let v = 50;
  return Array.from({ length: 60 }, (_, i) => {
    v += (Math.random() - 0.48) * 4;
    v = Math.min(92, Math.max(8, v));
    return { step: i, value: v };
  });
})();

/** Two simultaneous series (multi-line) — analogous to overlapping line charts in the gallery. */
export const concurrentMetrics = Array.from({ length: 42 }, (_, i) => ({
  hour: i,
  cpu: 35 + Math.sin(i / 6) * 22 + i * 0.15,
  mem: 48 + Math.cos(i / 7) * 18 + Math.sin(i / 3) * 8,
}));

/** Pseudo–Iris scatter + categorical field for glyphs (bubble size separate). */
export const irisStyleDots = Array.from({ length: 54 }, (_, i) => ({
  petalRatio: Number((Math.random() * 2.2 + 0.9).toFixed(2)),
  sepalRatio: Number((Math.random() * 1.8 + 0.55).toFixed(2)),
  mass: Number((Math.random() * 1.8 + 0.2).toFixed(2)),
  cluster: (i % 3) + 1,
}));

/** Histogram: pre-binned counts (typical histogram pipeline). */
export const reactionMsBins = [
  { bin: "0–20ms", count: 4 },
  { bin: "20–40ms", count: 12 },
  { bin: "40–60ms", count: 22 },
  { bin: "60–80ms", count: 18 },
  { bin: "80–100ms", count: 9 },
  { bin: ">100ms", count: 3 },
];

export const donutBrowsers = [
  { browser: "Chromium", share: 48 },
  { browser: "Safari", share: 32 },
  { browser: "Firefox", share: 12 },
  { browser: "Other", share: 8 },
];

export const radialStackSlices = [
  { region: "N", value: 30 },
  { region: "E", value: 24 },
  { region: "S", value: 22 },
  { region: "W", value: 24 },
];
