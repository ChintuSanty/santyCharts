import type { LinePlugin } from "../chart/line/pluginTypes";

/**
 * Lightweight plugin registry placeholder — assemble plugin arrays declaratively (`plugins={[...]`).
 * Extend this map at build-time for organization-specific presets.
 */

export const pluginRegistry = {
  line: {
    register(_id: string, _factory: (...args: never[]) => LinePlugin): void {},
  },
} as const;
