"use client";

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export const description = "A bar chart with a label";

const chartData = [
  { month: "Th2", desktop: 186 },
  { month: "Th3", desktop: 305 },
  { month: "Th4", desktop: 237 },
  { month: "Th5", desktop: 73 },
  { month: "Th6", desktop: 209 },
  { month: "Th7", desktop: 214 },
  { month: "CN", desktop: 337 },
];

const chartConfig = {
  desktop: {
    label: "Người dùng",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export function UsageChart() {
  return (
    <Card className="rounded-none border-none shadow-none h-full">
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 20,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={8}>
              <LabelList
                position="top"
                offset={12}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
            <ChartLegend
              content={(props: any) => (
                <div className="flex gap-5 items-center justify-center pt-3">
                  <ChartLegendContent {...props} className="justify-start items-center pt-0" />
                  <span className="text-muted-foreground text-xs">Đơn vị: người</span>
                </div>
              )}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
