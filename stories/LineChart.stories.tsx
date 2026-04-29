import type { Meta, StoryObj } from "@storybook/react-vite";
import { LineChart, createTooltipPlugin } from "santycharts";

const meta = {
  title: "santycharts/LineChart",
  component: LineChart,
} satisfies Meta<typeof LineChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basics: Story = {
  args: {
    height: 240,
    xKey: "day",
    yKey: "v",
    data: Array.from({ length: 24 }, (_, i) => ({
      day: i,
      v: Math.sin(i / 4) * 40 + 50 + i,
    })),
    smooth: true,
    plugins: [createTooltipPlugin()],
  },
};
