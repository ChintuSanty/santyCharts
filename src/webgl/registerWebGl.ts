/** WebGL backends are intentionally optional builds — register when available. */

export type WebGlRendererCapability = {
  /** Future: register a WebGPU / WebGL2 layer for mega-series density */
};

export function registerWebGlRendererPlaceholder(_cap?: WebGlRendererCapability): boolean {
  if (typeof window !== "undefined" && typeof window.console !== "undefined") {
    // eslint-disable-next-line no-console -- opt-in telemetry for missing WebGL bundles
    console.debug?.("[santycharts] WebGL renderer stub — bundle separate dist build if needed.");
  }
  return false;
}
