"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import PaginationControl from "@/components/pagination-control";
import { ButtonGroup } from "@/components/ui/button-group";
import { activityLogs } from "@/lib/mock_data/mock_agent_logs";
import Link from "next/link";

interface AgentLogsProps {
  page: number;
}

export default function AgentLogs({ page }: AgentLogsProps) {
  const [currentPage, setCurrentPage] = useState(page);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const totalPages = Math.ceil(activityLogs.length / rowsPerPage);

  // Calculate the data to display on current page
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentData = activityLogs.slice(startIndex, endIndex);

  // Handle rows per page change
  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1); // Reset to first page when changing rows per page
  };

  return (
    <div className="flex-1 bg-background rounded-t-xl">
      <SitebarHeader showTrigger={false}>
        <div className="grid grid-cols-1 gap-2 w-full">
          <div className="flex flex-wrap gap-2 w-full items-center justify-between">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-xl font-medium">
                Nhật ký làm việc của Agent
              </h1>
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
              Mã đơn hàng <ChevronDown />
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
            <TableHead>Mã nhật ký</TableHead>
            <TableHead>Tên khách hàng</TableHead>
            <TableHead>Nhóm Zalo</TableHead>
            <TableHead>Ngày tạo</TableHead>
            <TableHead>Mã đơn hàng</TableHead>
            <TableHead className="min-w-[200px]">Nội dung yêu cầu</TableHead>
            <TableHead className="min-w-[300px]">Nội dung phản hồi</TableHead>
            <TableHead className="sticky z-20 right-0 bg-sidebar">
              Hành động
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {currentData.map((log, idx) => (
            <TableRow key={log.id}>
              <TableCell className="text-center">
                {startIndex + idx + 1}
              </TableCell>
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
              <TableCell className="sticky z-20 right-0 bg-background">
                <Button
                  asChild
                  variant="link"
                  className="text-primary text-sm p-0"
                >
                  <Link href={`/theo-doi-agent/nhat-ky-lam-viec/${log.id}`}>
                    Xem chi tiết
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex flex-wrap gap-4 items-center justify-between p-4">
        <ButtonGroup>
          <Button variant="ghost" className="border-y border-l">
            Hiển thị:
          </Button>
          <Select
            value={rowsPerPage.toString()}
            onValueChange={handleRowsPerPageChange}
          >
            <SelectTrigger className="px-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10 dòng dữ liệu</SelectItem>
              <SelectItem value="20">20 dòng dữ liệu</SelectItem>
              <SelectItem value="50">50 dòng dữ liệu</SelectItem>
              <SelectItem value="100">100 dòng dữ liệu</SelectItem>
            </SelectContent>
          </Select>
        </ButtonGroup>

        <PaginationControl
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
