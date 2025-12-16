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
import { AlertCircle, CheckCircle2, ChevronDown, LogOut } from "lucide-react";
import { useState } from "react";
import PaginationControl from "@/components/pagination-control";
import { ButtonGroup } from "@/components/ui/button-group";
import { errorLogs } from "@/lib/mock_data/mock_agent_logs";
import Link from "next/link";

interface ErrorsLogsProps {
  page: number;
}

export default function ErrorsLogs({ page }: ErrorsLogsProps) {
  const [currentPage, setCurrentPage] = useState(page);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const totalPages = Math.ceil(errorLogs.length / rowsPerPage);

  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentData = errorLogs.slice(startIndex, endIndex);

  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  const getZaloBadgeIcon = (statusCode: string) => {
    switch (statusCode) {
      case "zalo-alive":
        return <CheckCircle2 className="size-4! text-green-500" />;
      case "zalo-logout":
        return <LogOut className="size-4! text-destructive" />;
      default:
        return <AlertCircle className="size-4! text-yellow-600" />;
    }
  };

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
        <TableBody>
          {currentData.map((error, idx) => (
            <TableRow key={error.id}>
              <TableCell className="text-center">
                {startIndex + idx + 1}
              </TableCell>
              <TableCell>{error.errorCode}</TableCell>
              <TableCell>{error.customerName}</TableCell>
              <TableCell>{error.zaloGroup}</TableCell>
              <TableCell>{error.startTime}</TableCell>
              <TableCell>{error.duration}</TableCell>
              <TableCell>
                <div className="max-w-[200px] whitespace-normal">
                  {error.nearestError}
                </div>
              </TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className="bg-transparent text-sm font-normal px-0"
                >
                  {getZaloBadgeIcon(error.zaloStatusCode)}
                  {error.zaloConnectionStatus}
                </Badge>
              </TableCell>
              <TableCell className="sticky z-20 right-0 bg-background">
                <Button
                  asChild
                  variant="link"
                  className="text-primary text-sm p-0"
                >
                  <Link href={`/giam-sat-agent/thong-ke-loi/${error.id}`}>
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
