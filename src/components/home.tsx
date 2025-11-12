"use client";
import React from "react";

import {
  Box,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  MessageSquare,
  User,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Item, ItemFooter, ItemHeader, ItemTitle } from "@/components/ui/item";
import { ChartContainer, ChartTooltip, ChartLegend } from "./ui/chart";
import * as RechartsPrimitive from "recharts";
import { LabelList } from "recharts";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";

export default function Home() {
  const items = [
    {
      icon: MessageSquare,
      title: "Tổng số tin nhắn đã xử lý",
      value: "1000",
    },
    {
      icon: User,
      title: "Số khách hàng đã tương tác",
      value: "20",
    },
    {
      icon: Box,
      title: "Số đơn hàng đã tạo",
      value: "855",
    },
    {
      icon: CircleCheck,
      title: "Tỷ lệ xử lý thành công",
      value: "90%",
    },
    {
      icon: CircleAlert,
      title: "Số lỗi phát sinh",
      value: "12",
    },
  ];

  // Component biểu đồ hoạt động
  const activityChartTabs = [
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
  ];

  function ActivityChart() {
    const [tab, setTab] = React.useState("tab0");
    const chart = activityChartTabs[tab === "tab0" ? 0 : 1];
    const data = chart.data.map((d) => ({ ...d }));
    return (
      <div className="bg-background rounded-lg p-4 shadow">
        <h2 className="text-lg font-semibold mb-4">Biểu đồ hoạt động</h2>
        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <TabsList className="bg-transparent h-auto justify-start gap-0 p-0">
            <TabsTrigger
              value="tab0"
              className="bg-transparent text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 mr-8 font-normal text-sm focus-visible:ring-0 focus-visible:outline-none"
            >
              {activityChartTabs[0].label}
            </TabsTrigger>
            <TabsTrigger
              value="tab1"
              className="bg-transparent text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 mr-8 font-normal text-sm focus-visible:ring-0 focus-visible:outline-none"
            >
              {activityChartTabs[1].label}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="tab0" className="mt-4">
            <ChartContainer
              config={{ bar: { color: "#b4aaff" } }}
              className="w-full h-80"
            >
              <RechartsPrimitive.BarChart
                data={activityChartTabs[0].data}
                margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
              >
                <RechartsPrimitive.XAxis dataKey="label" />
                <RechartsPrimitive.YAxis />
                <ChartTooltip />
                <RechartsPrimitive.Bar
                  dataKey="value"
                  name={activityChartTabs[0].label}
                  fill="#b4aaff"
                  radius={[6, 6, 0, 0]}
                >
                  <LabelList
                    position="top"
                    offset={8}
                    className="fill-foreground"
                    fontSize={12}
                  />
                </RechartsPrimitive.Bar>
              </RechartsPrimitive.BarChart>
            </ChartContainer>
          </TabsContent>
          <TabsContent value="tab1" className="mt-4">
            <ChartContainer
              config={{ bar: { color: "#b4aaff" } }}
              className="w-full h-80"
            >
              <RechartsPrimitive.BarChart
                data={activityChartTabs[1].data}
                margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
              >
                <RechartsPrimitive.XAxis dataKey="label" />
                <RechartsPrimitive.YAxis />
                <ChartTooltip />
                <RechartsPrimitive.Bar
                  dataKey="value"
                  name={activityChartTabs[1].label}
                  fill="#b4aaff"
                  radius={[6, 6, 0, 0]}
                >
                  <LabelList
                    position="top"
                    offset={8}
                    className="fill-foreground"
                    fontSize={12}
                  />
                </RechartsPrimitive.Bar>
              </RechartsPrimitive.BarChart>
            </ChartContainer>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col bg-sidebar pt-2 p-6">
      <div className="flex flex-col md:flex-row gap-2 justify-between items-start md:items-center pb-4">
        <h1 className="text-[22px] leading-[28px]">Tổng quan</h1>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="bg-[#E0E0E0] rounded-full">
            7 ngày trước
          </Badge>
          <Button size="sm" variant="ghost">
            30 tháng 10 - 05 tháng 11
            <ChevronDown />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {items.map(({ icon: Icon, title, value }, idx) => (
          <Item className="bg-background justify-between" key={idx}>
            <ItemHeader className="grid grid-cols-1">
              <Icon className="text-primary" />
              <ItemTitle className="text-muted-foreground font-medium">
                {title}
              </ItemTitle>
            </ItemHeader>
            <ItemFooter className="text-2xl">{value}</ItemFooter>
          </Item>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ActivityChart />
        {/* Tỉ lệ lỗi nguyên nhân chart*/}
      </div>
    </div>
  );
}
