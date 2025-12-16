"use client";

import { Button } from "@/components/ui/button";
import { FileInputIcon } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import PaginationControl from "@/components/pagination-control";
import { orders } from "@/lib/mock_data/mock-orders";
import OrderBadge from "./order-badge";
import { useState, useMemo } from "react";
import { useRouter } from "@bprogress/next";

interface OrderListProps {
  page: number;
}

export default function OrderList({ page }: OrderListProps) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(page);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(orders.length / rowsPerPage);

  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    return orders.slice(startIndex, endIndex);
  }, [currentPage, rowsPerPage]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US").format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN");
  };
  return (
    <div className="md:ml-4 md:rounded-xl mb-4 bg-background flex-1 flex flex-col">
      <div className="flex items-center justify-between gap-2 p-4">
        <h1 className="text-[22px]">Theo dõi đơn hàng</h1>
        <Button variant="outline" className="text-primary border-[#0000003B]">
          <FileInputIcon />
          Xuất file
        </Button>
      </div>

      <Table className="h-full">
        <TableHeader className="bg-sidebar">
          <TableRow>
            <TableHead className="text-center w-14">STT</TableHead>
            <TableHead>Đơn hàng</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Tổng tiền</TableHead>
            <TableHead>Ngày tạo</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedOrders.map((order, index) => {
            const stt = (currentPage - 1) * rowsPerPage + index + 1;
            return (
              <TableRow
                key={order.id}
                onClick={() => router.push(`/theo-doi-don-hang/${order.id}`)}
                className="cursor-pointer"
              >
                <TableCell className="text-center">{stt}</TableCell>
                <TableCell>{order.orderName}</TableCell>
                <TableCell>
                  <OrderBadge variant={order.status} />
                </TableCell>
                <TableCell>{formatCurrency(order.totalAmount)}</TableCell>
                <TableCell>{formatDate(order.createdAt)}</TableCell>
              </TableRow>
            );
          })}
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
