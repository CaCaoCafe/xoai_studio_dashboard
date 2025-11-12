"use client";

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

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* biểu đồ hoạt động chart (bar chart)*/}

        {/* Tỉ lệ theo dõi nguyên nhân chart (pie chart)*/}
      </div>
    </div>
  );
}
