import type { SantychartsTheme } from "../types";

const SERIES_DEFAULT = ["#0369a1", "#059669", "#d97706", "#dc2626", "#7c3aed"] as const;

export const lightTheme: SantychartsTheme = {
  mode: "light",
  background: "transparent",
  foreground: "rgba(15, 23, 42, 0.92)",
  muted: "rgba(71, 85, 105, 0.9)",
  grid: "rgba(15, 23, 42, 0.07)",
  axis: "rgba(15, 23, 42, 0.35)",
  accent: "#0369a1",
  series: [...SERIES_DEFAULT],
  fontSans: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`,
};

export const darkTheme: SantychartsTheme = {
  mode: "dark",
  background: "transparent",
  foreground: "rgba(241, 245, 249, 0.95)",
  muted: "rgba(148, 163, 184, 0.95)",
  grid: "rgba(248, 250, 252, 0.08)",
  axis: "rgba(203, 213, 225, 0.45)",
  accent: "#38bdf8",
  series: ["#38bdf8", "#34d399", "#fbbf24", "#f87171", "#c084fc"],
  fontSans: lightTheme.fontSans,
};
