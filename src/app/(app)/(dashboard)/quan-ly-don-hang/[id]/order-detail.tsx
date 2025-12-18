"use client";

import NotFound from "@/components/not-found";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { orders, type OrderStatus } from "@/lib/mock_data/mock-orders";
import { orderItems } from "@/lib/mock_data/mock-order-items";
import { ChevronLeft, SearchIcon, Trash2 } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import PaginationControl from "@/components/pagination-control";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const statusLabels: Record<OrderStatus, string> = {
  pending: "Đang giao dịch",
  shipped: "Đang vận chuyển",
  confirmed: "Đã hoàn thành",
  cancelled: "Đã hủy",
};

interface OrderDetailProps {
  id: string;
}

interface OrderFormData {
  orderName: string;
  status: string;
  totalAmount: number;
  createdAt: string;
}

export default function OrderDetail({ id }: OrderDetailProps) {
  const order = orders.find((order) => order.id === id);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");

  const { register } = useForm<OrderFormData>({
    defaultValues: order
      ? {
          orderName: order.orderName,
          status: order.status,
          totalAmount: order.totalAmount,
          createdAt: order.createdAt,
        }
      : undefined,
  });

  const filteredItems = useMemo(() => {
    return orderItems.filter(
      (item) =>
        item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sapId.includes(searchQuery)
    );
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredItems.length / rowsPerPage);

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredItems.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredItems, currentPage, rowsPerPage]);

  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US").format(amount);
  };

  if (!order) {
    return <NotFound />;
  }
  return (
    <div className="md:ml-4 md:rounded-xl mb-4 flex-1 flex flex-col">
      <div className="w-full p-4 bg-background rounded-t-xl flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" asChild>
            <Link href=".">
              <ChevronLeft className="size-6" />
            </Link>
          </Button>
          <h1 className="text-[22px]">{order.orderName}</h1>
        </div>
        <Button>Lưu chỉnh sửa</Button>
      </div>

      {/* form */}
      <div className="bg-background p-4 grid grid-cols-1 md:grid-cols-2 gap-4 rounded-b-xl">
        <div className="grid grid-cols-1 gap-4">
          <Field>
            <FieldLabel>Tên sản phẩm</FieldLabel>
            <Input
              {...register("orderName")}
              className="h-10 disabled:bg-[#0000000D] border-[#0000001A]"
            />
          </Field>

          <Field>
            <FieldLabel>Trạng thái</FieldLabel>
            <Input
              value={statusLabels[order.status]}
              className="h-10 disabled:bg-[#0000000D] border-[#0000001A]"
              disabled
              readOnly
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <Field>
            <FieldLabel>Tổng tiền</FieldLabel>
            <Input
              {...register("totalAmount")}
              type="number"
              disabled
              className="h-10 disabled:bg-[#0000000D] border-[#0000001A]"
            />
          </Field>

          <Field>
            <FieldLabel>Ngày tạo</FieldLabel>
            <Input
              {...register("createdAt")}
              className="h-10 disabled:bg-[#0000000D] border-[#0000001A]"
              disabled
            />
          </Field>
        </div>
      </div>

      {/* table */}
      <div className="mt-4 bg-background rounded-xl flex flex-col flex-1">
        <div className="p-4 rounded-t-xl flex flex-col md:flex-row items-center justify-between gap-4">
          <h2 className="text-lg font-medium">Danh sách sản phẩm</h2>
          <InputGroup className="max-w-[400px]">
            <InputGroupInput
              placeholder="Tìm kiếm sản phẩm..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
            <InputGroupAddon align="inline-end">
              <SearchIcon />
            </InputGroupAddon>
          </InputGroup>
        </div>
        <Table className="h-full">
          <TableHeader className="bg-sidebar">
            <TableRow>
              <TableHead className="text-center w-14">STT</TableHead>
              <TableHead>SAP ID</TableHead>
              <TableHead>Tên sản phẩm</TableHead>
              <TableHead>Số lượng</TableHead>
              <TableHead>Đơn vị</TableHead>
              <TableHead>Giá</TableHead>
              <TableHead className="w-14"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedItems.map((item, index) => {
              const stt = (currentPage - 1) * rowsPerPage + index + 1;
              return (
                <TableRow key={item.id}>
                  <TableCell className="text-center">{stt}</TableCell>
                  <TableCell>{item.sapId}</TableCell>
                  <TableCell>{item.productName}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell className="capitalize">{item.unit}</TableCell>
                  <TableCell>{formatCurrency(item.price)}</TableCell>
                  <TableCell>
                    <DeleteProductDialog />
                  </TableCell>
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
    </div>
  );
}

function DeleteProductDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" variant="ghost">
          <Trash2 className="text-destructive" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="text-destructive text-2xl">
            Thông báo
          </DialogTitle>
          <DialogDescription>
            Bạn có chắc chắn muốn xóa sản phẩm này không?
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="pt-2">
          <DialogClose asChild>
            <Button variant="outline">Hủy</Button>
          </DialogClose>
          <Button variant="destructive">Xóa sản phẩm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
