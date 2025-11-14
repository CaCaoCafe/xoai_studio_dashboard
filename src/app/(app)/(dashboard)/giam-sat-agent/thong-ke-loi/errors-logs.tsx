"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Table, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronDown } from "lucide-react";

interface ErrorsLogsProps {
  page: number;
}

export default function ErrorsLogs({ page }: ErrorsLogsProps) {
  return (
    <div className="flex-1 bg-background rounded-t-xl">
      <SitebarHeader showTrigger={false}>
        <div className="grid grid-cols-1 gap-2 w-full">
          <div className="flex flex-wrap gap-2 w-full items-center justify-between">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-xl font-medium">Thống kê lỗi</h1>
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

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm">
              Mã lỗi <ChevronDown />
            </Button>
            <Button variant="outline" size="sm">
              Nhóm Zalo <ChevronDown />
            </Button>
          </div>
        </div>
      </SitebarHeader>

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
            <TableHead className="sticky z-20 right-0 bg-sidebar">
              Hành động
            </TableHead>
          </TableRow>
        </TableHeader>
        
      </Table>
    </div>
  );
}
