"use client";

import {
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Bar,
  LabelList,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import React from "react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export default function Report() {
  const activityChartTabs = [
    {
      label: "Số lượng khách hàng tiếp cận",
      data: [
        { label: "30/10", value: 27 },
        { label: "31/10", value: 20 },
        { label: "01/11", value: 13 },
        { label: "02/11", value: 35 },
        { label: "03/11", value: 8 },
        { label: "04/11", value: 13 },
        { label: "05/11", value: 20 },
      ],
      unit: "Khách hàng",
      max: 40,
    },
    {
      label: "Số lượng đơn hàng đã tạo",
      data: [
        { label: "30/10", value: 100 },
        { label: "31/10", value: 20 },
        { label: "01/11", value: 60 },
        { label: "02/11", value: 35 },
        { label: "03/11", value: 8 },
        { label: "04/11", value: 13 },
        { label: "05/11", value: 20 },
      ],
      unit: "Đơn hàng",
      max: 110,
    },
    {
      label: "Số lượng tin nhắn đã xử lý",
      data: [
        { label: "30/10", value: 8500 },
        { label: "31/10", value: 6000 },
        { label: "01/11", value: 3800 },
        { label: "02/11", value: 12000 },
        { label: "03/11", value: 1500 },
        { label: "04/11", value: 3000 },
        { label: "05/11", value: 6000 },
      ],
      unit: "Tin nhắn",
      max: 12000,
    },
  ];

  function ActivityChart() {
    const [tab, setTab] = React.useState("tab0");

    return (
      <div className="bg-background rounded-lg p-4 ">
        <h2 className="text-lg font-semibold mb-4">
          Thống kê hiệu suất hệ thống
        </h2>
        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <div className="relative overflow-x-auto h-12">
            <TabsList className="absolute bg-transparent h-auto justify-start gap-4 p-0">
              <TabsTrigger
                value="tab0"
                className="bg-transparent text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 font-normal text-sm focus-visible:ring-0 focus-visible:outline-none"
              >
                {activityChartTabs[0].label}
              </TabsTrigger>
              <TabsTrigger
                value="tab1"
                className="bg-transparent text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 font-normal text-sm focus-visible:ring-0 focus-visible:outline-none"
              >
                {activityChartTabs[1].label}
              </TabsTrigger>
              <TabsTrigger
                value="tab2"
                className="bg-transparent text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 font-normal text-sm focus-visible:ring-0 focus-visible:outline-none"
              >
                {activityChartTabs[2].label}
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="tab0" className="mt-4 overflow-x-auto">
            <svg style={{ height: 0 }}>
              <defs>
                <linearGradient id="gradientBar0" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ACA9FF" />
                  <stop offset="100%" stopColor="#CDBCF5" />
                </linearGradient>
              </defs>
            </svg>
            <ChartContainer
              config={{ bar: { color: "#b4aaff" } }}
              className="h-80 w-auto sm:w-full"
            >
              <BarChart
                data={activityChartTabs[0].data}
                margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
              >
                <XAxis dataKey="label" />
                <YAxis />
                <Bar
                  dataKey="value"
                  name={activityChartTabs[0].label}
                  fill="url(#gradientBar0)"
                >
                  <LabelList
                    position="top"
                    offset={8}
                    className="fill-foreground"
                    fontSize={12}
                  />
                </Bar>
              </BarChart>
            </ChartContainer>
          </TabsContent>
          <TabsContent value="tab1" className="mt-4 overflow-x-auto">
            <svg style={{ height: 0 }}>
              <defs>
                <linearGradient id="gradientBar1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ACA9FF" />
                  <stop offset="100%" stopColor="#CDBCF5" />
                </linearGradient>
              </defs>
            </svg>
            <ChartContainer
              config={{ bar: { color: "#b4aaff" } }}
              className="h-80 w-auto sm:w-full"
            >
              <BarChart
                data={activityChartTabs[1].data}
                margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
              >
                <XAxis dataKey="label" />
                <YAxis />
                <Bar
                  dataKey="value"
                  name={activityChartTabs[1].label}
                  fill="url(#gradientBar1)"
                >
                  <LabelList
                    position="top"
                    offset={8}
                    className="fill-foreground"
                    fontSize={12}
                  />
                </Bar>
              </BarChart>
            </ChartContainer>
          </TabsContent>
          <TabsContent value="tab2" className="mt-4 overflow-x-auto">
            <svg style={{ height: 0 }}>
              <defs>
                <linearGradient id="gradientArea2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ACA9FF" stopOpacity={1} />
                  <stop offset="100%" stopColor="#CDBCF5" stopOpacity={1} />
                </linearGradient>
              </defs>
            </svg>
            <ChartContainer
              config={{ line: { color: "#b4aaff" } }}
              className="h-80 w-auto sm:w-full"
            >
              <AreaChart
                data={activityChartTabs[2].data}
                margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" />
                <YAxis />
                <Area
                  type="linear"
                  dataKey="value"
                  stroke="#b4aaff"
                  strokeWidth={2}
                  fill="url(#gradientArea2)"
                />
                <Line
                  type="linear"
                  dataKey="value"
                  stroke="#b4aaff"
                  strokeWidth={2}
                  dot={{ fill: "#b4aaff", r: 4 }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
              </AreaChart>
            </ChartContainer>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  const errorStatisticsTabs = [
    {
      label: "Tỷ lệ lỗi theo nguyên nhân",
      type: "pie",
      data: [
        { name: "Các lỗi khác", value: 10, color: "#D4A5FF" },
        { name: "Mất kết nối internet", value: 30, color: "#B8A1FF" },
        {
          name: "Có lỗi xảy ra trong quá trình chạy Agent",
          value: 25,
          color: "#FF9F43",
        },
        { name: "Agent ko hoạt động", value: 20, color: "#FFD93D" },
        { name: "Zalo bị đăng xuất", value: 15, color: "#FFD7A8" },
      ],
    },
    {
      label: "Thống kê lỗi",
      type: "bar",
      data: [
        { label: "30/10", value: 10 },
        { label: "31/10", value: 15 },
        { label: "01/11", value: 24 },
        { label: "02/11", value: 7 },
        { label: "03/11", value: 9 },
        { label: "04/11", value: 7 },
        { label: "05/11", value: 5 },
      ],
    },
  ];

  function ErrorStatisticsChart() {
    const [tab, setTab] = React.useState("etab0");
    const chart = errorStatisticsTabs[tab === "etab0" ? 0 : 1];

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
        <div className="bg-background rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-4">
            Tỷ lệ lỗi theo nguyên nhân
          </h2>
          <div className="overflow-x-auto">
            <ChartContainer
              config={{ pie: { color: "#8b7fff" } }}
              className="h-80 w-auto sm:w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart
                  margin={{ top: 30, right: 120, bottom: 30, left: 120 }}
                >
                  <Pie
                    data={errorStatisticsTabs[0].data}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                    label={({
                      name,
                      percent,
                      cx,
                      cy,
                      midAngle,
                      innerRadius,
                      outerRadius,
                    }) => {
                      const RADIAN = Math.PI / 180;
                      const radius = outerRadius + 40;
                      const x = cx + radius * Math.cos(-midAngle * RADIAN);
                      const y = cy + radius * Math.sin(-midAngle * RADIAN);
                      const textAnchor = x > cx ? "start" : "end";

                      const maxCharsPerLine = 20;
                      const words = name.split(" ");
                      const lines: string[] = [];
                      let currentLine = "";

                      words.forEach((word: string) => {
                        if (
                          (currentLine + " " + word).trim().length <=
                          maxCharsPerLine
                        ) {
                          currentLine = (currentLine + " " + word).trim();
                        } else {
                          if (currentLine) lines.push(currentLine);
                          currentLine = word;
                        }
                      });
                      if (currentLine) lines.push(currentLine);

                      return (
                        <g>
                          <text
                            x={x}
                            y={y - 8 - (lines.length - 1) * 6}
                            textAnchor={textAnchor}
                            fill="currentColor"
                            fontSize="16"
                            fontWeight="600"
                          >
                            {`${(percent * 100).toFixed(0)}%`}
                          </text>
                          {lines.map((line, idx) => (
                            <text
                              key={idx}
                              x={x}
                              y={y + 10 + idx * 14}
                              textAnchor={textAnchor}
                              fill="#999999"
                              fontSize="12"
                            >
                              {line}
                            </text>
                          ))}
                        </g>
                      );
                    }}
                    labelLine={{
                      stroke: "#999999",
                      strokeWidth: 1,
                    }}
                  >
                    {(
                      errorStatisticsTabs[0].data as Array<{
                        name: string;
                        value: number;
                        color: string;
                      }>
                    ).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </div>

        <div className="bg-background rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-4">Thống kê lỗi</h2>

          <div className="overflow-x-auto">
            <svg style={{ height: 0 }}>
              <defs>
                <linearGradient id="gradientBar2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF9945" />
                  <stop offset="100%" stopColor="#F8D4B7" />
                </linearGradient>
              </defs>
            </svg>
            <ChartContainer
              config={{ bar: { color: "#ff9f43" } }}
              className="h-80 w-auto sm:w-full"
            >
              <BarChart
                data={errorStatisticsTabs[1].data}
                margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis />
                <Bar
                  dataKey="value"
                  name={errorStatisticsTabs[1].label}
                  fill="url(#gradientBar2)"
                >
                  <LabelList
                    position="top"
                    offset={8}
                    className="fill-foreground"
                    fontSize={12}
                  />
                </Bar>
              </BarChart>
            </ChartContainer>
          </div>
        </div>
      </div>
    );
  }

  const successRateData = [
    { label: "30/10", value: 80 },
    { label: "31/10", value: 85 },
    { label: "01/11", value: 95 },
    { label: "02/11", value: 97 },
    { label: "03/11", value: 92 },
    { label: "04/11", value: 95 },
    { label: "05/11", value: 100 },
  ];

  function SuccessRateChart() {
    return (
      <div className="bg-background rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-4">
          Tỉ lệ xử lý thành công theo ngày
        </h2>

        <div className="overflow-x-auto">
          <svg style={{ height: 0 }}>
            <defs>
              <linearGradient id="gradientArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6EE7B7" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#6EE7B7" stopOpacity={0.05} />
              </linearGradient>
            </defs>
          </svg>

          <ChartContainer
            config={{ line: { color: "#10b981" } }}
            className="h-80 w-auto sm:w-full"
          >
            <AreaChart
              data={successRateData}
              margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="label" />
              <YAxis
                domain={[0, 100]}
                ticks={[0, 20, 40, 60, 80, 100]}
                tickFormatter={(value) => `${value}%`}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Area
                type="linear"
                dataKey="value"
                stroke="#10b981"
                strokeWidth={2}
                fill="url(#gradientArea)"
              />
              <Line
                type="linear"
                dataKey="value"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ fill: "#10b981", r: 4 }}
              />
            </AreaChart>
          </ChartContainer>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="w-full md:pl-4">
        <ActivityChart />
      </div>

      <div className="mt-4 w-full md:pl-4">
        <ErrorStatisticsChart />
      </div>

      <div className="mt-4 w-full md:pl-4 pb-6">
        <SuccessRateChart />
      </div>
    </>
  );
}
