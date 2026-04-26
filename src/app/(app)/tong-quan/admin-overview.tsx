"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Item, ItemFooter, ItemHeader, ItemTitle } from "@/components/ui/item";
import {
  Box,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  MessageSquare,
  User,
} from "lucide-react";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Line,
  XAxis,
  YAxis,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { agentsList, status } from "@/lib/mock_data/mock_agent_logs";

export default function AdminOverviewPage() {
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
        <h2 className="text-lg font-semibold mb-4">Biểu đồ hoạt động</h2>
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
  return (
    <>
      <div className="flex flex-col md:flex-row gap-2 justify-between items-start md:items-center pb-4">
        <div className="flex items-center gap-2">
          <h1 className="text-[22px] leading-[28px]">Tổng quan</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="secondary"
            className="bg-[#E0E0E0] dark:bg-secondary rounded-full"
          >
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

      <div className="w-full mt-4">
        <ActivityChart />
      </div>

      <div className="mt-4 mb-4 rounded-lg bg-background pb-6">
        <div className="w-full p-4">
          <h1 className="text-lg font-semibold">Trạng thái hệ thống</h1>
        </div>

        <Table className="h-full">
          <TableHeader className="bg-sidebar">
            <TableRow>
              <TableHead className="w-[80px] text-center">STT</TableHead>
              <TableHead>Tên agent</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Lần quét gần nhất</TableHead>
              <TableHead>Thời gian hoạt động</TableHead>
              <TableHead>Số lượng tin nhắn</TableHead>
              <TableHead>Số lượng đơn hàng</TableHead>
              <TableHead>Thiếu thông tin</TableHead>
              <TableHead>Lỗi gần nhất</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {agentsList.map((agent) => (
              <TableRow key={agent.id}>
                <TableCell className="text-center">{agent.id}</TableCell>
                <TableCell>{agent.agentEmail}</TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    style={{
                      backgroundColor:
                        status[agent.status as keyof typeof status].color,
                      color:
                        `${status[agent.status as keyof typeof status].textColor} !important`,
                    }}
                    className="rounded-full"
                  >
                    {status[agent.status as keyof typeof status].msg}
                  </Badge>
                </TableCell>
                <TableCell>{agent.lastScan}</TableCell>
                <TableCell>{agent.uptime}</TableCell>
                <TableCell>{agent.messageCount}</TableCell>
                <TableCell>{agent.orderCount}</TableCell>
                <TableCell>{agent.missingInfo}</TableCell>
                <TableCell>{agent.lastError}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
