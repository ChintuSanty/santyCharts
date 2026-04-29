import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScatterChart } from "santycharts";

const meta = {
  title: "santycharts/ScatterChart",
  component: ScatterChart,
} satisfies Meta<typeof ScatterChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scatter: Story = {
  args: {
    height: 260,
    xKey: "x",
    yKey: "y",
    data: Array.from({ length: 40 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
    })),
  },
};

export const Bubble: Story = {
  args: {
    height: 260,
    xKey: "x",
    yKey: "y",
    rKey: "z",
    data: Array.from({ length: 35 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      z: Math.random() * 40 + 5,
    })),
  },
};
