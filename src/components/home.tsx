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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChartContainer } from "./ui/chart";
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
} from "recharts";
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
      <div className="bg-background rounded-lg p-4 ">
        <h2 className="text-lg font-semibold mb-4">Thống kê lỗi</h2>
        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <div className="relative overflow-x-auto h-12">
            <TabsList className="absolute bg-transparent h-auto justify-start gap-4 p-0">
              <TabsTrigger
                value="etab0"
                className="bg-transparent text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 font-normal text-sm focus-visible:ring-0 focus-visible:outline-none"
              >
                {errorStatisticsTabs[0].label}
              </TabsTrigger>
              <TabsTrigger
                value="etab1"
                className="bg-transparent text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 font-normal text-sm focus-visible:ring-0 focus-visible:outline-none"
              >
                {errorStatisticsTabs[1].label}
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="etab0" className="">
            <ChartContainer
              config={{ pie: { color: "#8b7fff" } }}
              className="w-full h-80"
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
          </TabsContent>
          <TabsContent value="etab1" className="mt-4 overflow-x-auto">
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

      <div className="mt-4 grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ActivityChart />
        <ErrorStatisticsChart />
      </div>

      <div className="mt-4 bg-background rounded-lg py-4">
        <ActivityLogsAndErrorStats />
      </div>
    </div>
  );
}

function ActivityLogsAndErrorStats() {
  const [tab, setTab] = React.useState("activity-logs");

  const activityLogs = [
    {
      id: "LOG#00010",
      customerName: "Anh Thắng",
      zaloGroup: "Khách lẻ 01",
      date: "10:04 07/11/2025",
      orderId: "UPDATE_ORDER",
      requestContent: '"Thêm 5 thùng nữa nhá"',
      responseContent:
        'Anh kiểm tra lại đơn giúp em nhé. Sản phẩm "25 thùng mỳ tôm".\nAnh cung cấp thêm giúp em\n• Thời gian nhận hàng mong muốn\n• Địa chỉ nhận hàng: tên người nhận, số điện thoại, địa chỉ đầy đủ',
    },
    {
      id: "LOG#00009",
      customerName: "Anh Thắng",
      zaloGroup: "Khách lẻ 01",
      date: "09:25 07/11/2025",
      orderId: "CREATE_ORDER",
      requestContent:
        '"Cho anh 152 thùng mì tôm đến địa chỉ vị terra, anh hưng em nhé"',
      responseContent:
        '"Dạ, em đã ghi nhận đơn 152 thùng mì tôm đến Vị Terra An Hưng ạ. Anh muốn giao hàng vào ngày nào ạ?"',
    },
    {
      id: "LOG#00008",
      customerName: "Anh Thắng",
      zaloGroup: "Khách lẻ 01",
      date: "09:56 07/11/2025",
      orderId: "CREATE_ORDER",
      requestContent: '"Ship cho anh 50 thùng nước suối qua 123 Lê Duẩn."',
      responseContent:
        '"Dạ vâng, em cho ship 50 thùng nước suối qua 123 Lê Duẩn cho anh ngay ạ."',
    },
    {
      id: "LOG#00007",
      customerName: "Anh Thắng",
      zaloGroup: "Khách lẻ 01",
      date: "09:45 07/11/2025",
      orderId: "CREATE_ORDER",
      requestContent: '"Em ơi, giao cho anh 10 thùng bò húc vào ngay mai nhé."',
      responseContent:
        '"Dạ, em ghi nhận 10 thùng bò húc giao ngày mai. Anh cho em xin địa chỉ giao hàng cụ thể ạ?"',
    },
    {
      id: "LOG#00006",
      customerName: "Nương Hân Quốc Korgi",
      zaloGroup: "Khách lẻ 02",
      date: "09:12 07/11/2025",
      orderId: "CREATE_ORDER",
      requestContent: '"Giao cho anh vào ngày mai, địa chỉ như cũ nhé."',
      responseContent:
        '"Dạ vâng. Anh vui lòng cho em biết anh muốn đặt sản phẩm gì và số lượng bao nhiêu ạ?"',
    },
  ];

  const errorStats = [
    {
      id: "BUG#0010",
      errorCode: "BUG#0010",
      customerName: "Anh Thắng",
      zaloGroup: "Khách lẻ 1",
      startTime: "09:30 07/11/2025",
      duration: "1 giờ 30 phút",
      nearestError: "Zalo bị đăng xuất",
      zaloConnectionStatus: "Zalo bị đăng xuất",
      statusColor: "text-red-600",
    },
    {
      id: "BUG#0009",
      errorCode: "BUG#0009",
      customerName: "Anh Thắng",
      zaloGroup: "Khách lẻ 1",
      startTime: "08:30 07/11/2025",
      duration: "1 giờ 00 phút",
      nearestError: "Zalo bị đăng xuất",
      zaloConnectionStatus: "Zalo bị đăng xuất",
      statusColor: "text-red-600",
    },
    {
      id: "BUG#0009-2",
      errorCode: "BUG#0009",
      customerName: "Chị Liên",
      zaloGroup: "Đại lý 2",
      startTime: "15:10 06/11/2025",
      duration: "2 giờ 15 phút",
      nearestError: "Zalo bị đăng xuất",
      zaloConnectionStatus: "Zalo bị đăng xuất",
      statusColor: "text-red-600",
    },
    {
      id: "BUG#0007",
      errorCode: "BUG#0007",
      customerName: "Chị Liên",
      zaloGroup: "Đại lý 2",
      startTime: "10:02 06/11/2025",
      duration: "30 phút",
      nearestError: "Mất kết nối internet",
      zaloConnectionStatus: "Không xác định",
      statusColor: "text-yellow-600",
    },
    {
      id: "BUG#0006",
      errorCode: "BUG#0006",
      customerName: "Anh Dương",
      zaloGroup: "Khách lẻ 3",
      startTime: "08:45 05/11/2025",
      duration: "30 phút",
      nearestError: "Mất kết nối internet",
      zaloConnectionStatus: "Không xác định",
      statusColor: "text-yellow-600",
    },
  ];

  return (
    <Tabs value={tab} onValueChange={setTab} className="w-full">
      <div className="flex justify-between items-center mb-4">
        <div className="relative overflow-x-auto flex-1">
          <TabsList className="bg-transparent h-auto justify-start gap-4 p-0 px-4">
            <TabsTrigger
              value="activity-logs"
              className="bg-transparent text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 font-normal text-sm focus-visible:ring-0 focus-visible:outline-none"
            >
              Nhật ký làm việc của Agent
            </TabsTrigger>
            <TabsTrigger
              value="error-stats"
              className="bg-transparent text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 font-normal text-sm focus-visible:ring-0 focus-visible:outline-none"
            >
              Thống kê lỗi
            </TabsTrigger>
          </TabsList>
        </div>
        <Button variant="link" className="text-primary text-sm">
          Xem tất cả
        </Button>
      </div>

      <TabsContent value="activity-logs" className="mt-0">
        <Table>
          <TableHeader className="bg-sidebar">
            <TableRow>
              <TableHead className="text-center">STT</TableHead>
              <TableHead>Mã nhật ký</TableHead>
              <TableHead>Tên khách hàng</TableHead>
              <TableHead>Nhóm Zalo</TableHead>
              <TableHead>Ngày tạo</TableHead>
              <TableHead>Mã đơn hàng</TableHead>
              <TableHead className="min-w-[200px]">Nội dung yêu cầu</TableHead>
              <TableHead className="min-w-[300px]">Nội dung phản hồi</TableHead>
              <TableHead className="sticky right-0 bg-sidebar shadow-[-4px_0_8px_rgba(0,0,0,0.1)]">
                Hành động
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activityLogs.map((log, idx) => (
              <TableRow key={log.id}>
                <TableCell className="text-center">{idx + 1}</TableCell>
                <TableCell>{log.id}</TableCell>
                <TableCell>{log.customerName}</TableCell>
                <TableCell>{log.zaloGroup}</TableCell>
                <TableCell>{log.date}</TableCell>
                <TableCell>{log.orderId}</TableCell>
                <TableCell>
                  <div className="max-w-[200px] whitespace-normal">
                    {log.requestContent}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="max-w-[300px] whitespace-normal">
                    {log.responseContent}
                  </div>
                </TableCell>
                <TableCell className="sticky right-0 bg-background shadow-[-4px_0_8px_rgba(0,0,0,0.1)]">
                  <Button variant="link" className="text-primary text-sm p-0">
                    Xem chi tiết
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TabsContent>

      <TabsContent value="error-stats" className="mt-0">
        <Table>
          <TableHeader className="bg-sidebar">
            <TableRow>
              <TableHead className="text-center">STT</TableHead>
              <TableHead>Mã lỗi</TableHead>
              <TableHead>Tên khách hàng</TableHead>
              <TableHead>Nhóm Zalo</TableHead>
              <TableHead>Thời gian khởi chạy</TableHead>
              <TableHead>Thời gian hoạt động</TableHead>
              <TableHead>Lỗi gần nhất</TableHead>
              <TableHead>Kết nối Zalo</TableHead>
              <TableHead className="sticky right-0 bg-sidebar shadow-[-4px_0_8px_rgba(0,0,0,0.1)]">
                Hành động
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {errorStats.map((error, idx) => (
              <TableRow key={error.id}>
                <TableCell className="text-center">{idx + 1}</TableCell>
                <TableCell>{error.errorCode}</TableCell>
                <TableCell>{error.customerName}</TableCell>
                <TableCell>{error.zaloGroup}</TableCell>
                <TableCell>{error.startTime}</TableCell>
                <TableCell>{error.duration}</TableCell>
                <TableCell>{error.nearestError}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-block w-2 h-2 rounded-full ${
                        error.statusColor === "text-red-600"
                          ? "bg-red-600"
                          : "bg-yellow-600"
                      }`}
                    />
                    <span className={error.statusColor}>
                      {error.zaloConnectionStatus}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="sticky right-0 bg-background shadow-[-4px_0_8px_rgba(0,0,0,0.1)]">
                  <Button variant="link" className="text-primary text-sm p-0">
                    Xem chi tiết
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TabsContent>
    </Tabs>
  );
}
