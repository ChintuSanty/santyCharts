import type { Meta, StoryObj } from "@storybook/react-vite";
import { AreaChart } from "santycharts";

const meta = {
  title: "santycharts/AreaChart",
  component: AreaChart,
} satisfies Meta<typeof AreaChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basics: Story = {
  args: {
    height: 260,
    xKey: "x",
    yKey: "y",
    smooth: true,
    data: Array.from({ length: 32 }, (_, i) => ({ x: i, y: Math.sin(i / 4) * 20 + 50 + i * 0.3 })),
    fill: "#0ea5e9",
    stroke: "#7dd3fc",
  },
};
