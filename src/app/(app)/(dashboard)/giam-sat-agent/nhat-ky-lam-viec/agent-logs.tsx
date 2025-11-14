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
import { ChevronDown } from "lucide-react";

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

export default function AgentLogs() {
  return (
    <>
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
            <TableHead className="sticky z-20 right-0 bg-sidebar transition-shadow shadow-[-4px_0_8px_rgba(0,0,0,0.1)] border-l">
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
              <TableCell className="sticky z-20 right-0 bg-background transition-shadow shadow-[-4px_0_8px_rgba(0,0,0,0.1)] border-l">
                <Button variant="link" className="text-primary text-sm p-0">
                  Xem chi tiết
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
