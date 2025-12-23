"use client";

import { Button } from "@/components/ui/button";
import { ClientGroup } from "@/lib/data/client-group";
import { MoveLeft, Trash2Icon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";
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
import { ButtonGroup } from "@/components/ui/button-group";
import PaginationControl from "@/components/pagination-control";
import { Spinner } from "@/components/ui/spinner";
import { Icons } from "@/components/icons";
import { getErrorMessage } from "@/lib/error-message";
import { cn } from "@/lib/utils";
import {
  getGroupShipToProductList,
  deleteGroupShipToProduct,
} from "@/lib/data/group-ship-to-products";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import { mutate } from "swr";
import { GroupShipTo } from "@/lib/data/group-ship-tos";

interface ShipToProductsProps {
  clientGroupId: string;
  shipToId: string;
  clientGroup: ClientGroup;
  shipTo: GroupShipTo;
}

export default function ShipToProducts({
  clientGroupId,
  shipToId,
  clientGroup,
  shipTo,
}: ShipToProductsProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(50);

  const { data, error, isLoading } = useSWR(
    ["group-ship-to-products", shipToId, currentPage, rowsPerPage],
    ([, shipToId, page, size]) =>
      getGroupShipToProductList(page, size, shipToId),
    {
      shouldRetryOnError: false,
    }
  );

  // Calculate pagination
  const totalItems = data?.total ?? 0;
  const size = data?.size ?? rowsPerPage;
  const totalPages = Math.max(1, Math.ceil(totalItems / size));
  const startIndex = (currentPage - 1) * size;

  // Handle rows per page change
  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  const formatPrice = (price: string) => {
    return Number(price).toLocaleString("en-US");
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteGroupShipToProduct(id);
      toast.success("Xóa sản phẩm thành công");
      // Revalidate data
      mutate(["group-ship-to-products", shipToId, currentPage, rowsPerPage]);
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail || "Có lỗi xảy ra khi xóa sản phẩm"
        )
      );
    }
  };

  const renderTableBody = () => {
    if (isLoading) {
      return (
        <TableRow className="hover:bg-background">
          <TableCell
            colSpan={6}
            className="text-center py-6 text-muted-foreground hover:bg-background"
          >
            <div className="flex items-center justify-center gap-2 w-full">
              <Spinner />
              Đang tải dữ liệu...
            </div>
          </TableCell>
        </TableRow>
      );
    }

    if (error) {
      return (
        <TableRow className="hover:bg-background">
          <TableCell
            colSpan={6}
            className="text-center py-6 text-red-500 hover:bg-background"
          >
            {getErrorMessage(
              (error as any)?.response?.data?.detail ||
                "Có lỗi xảy ra, vui lòng thử lại."
            )}
          </TableCell>
        </TableRow>
      );
    }

    if (data?.items?.length === 0) {
      return (
        <TableRow className="hover:bg-background">
          <TableCell
            colSpan={6}
            className="text-center p-4 hover:bg-background"
          >
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <Icons.empty />
              <span>Không có dữ liệu</span>
            </div>
          </TableCell>
        </TableRow>
      );
    }

    return data?.items?.map((item, idx) => {
      const rowIndex = startIndex + idx + 1;
      const product = item.group_product;

      if (!product) return null;

      return (
        <TableRow key={item.id}>
          <TableCell className="text-center">{rowIndex}</TableCell>
          <TableCell>{product.product_name}</TableCell>
          <TableCell>{product.product_sap_id}</TableCell>
          <TableCell>{product.unit}</TableCell>
          <TableCell>{formatPrice(product.price)}</TableCell>
          <TableCell>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  size="icon-sm"
                  variant="ghost"
                  className="mx-auto block"
                >
                  <Trash2Icon className="text-destructive" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
                  <AlertDialogDescription>
                    Bạn có chắc chắn muốn xóa sản phẩm "{product.product_name}"
                    khỏi ship-to này không? Hành động này không thể hoàn tác.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Hủy</AlertDialogCancel>
                  <AlertDialogAction onClick={() => handleDelete(item.id)}>
                    Xóa
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </TableCell>
        </TableRow>
      );
    });
  };

  return (
    <>
      <div className="ml-4 flex items-center gap-2">
        <Button asChild variant="ghost" className="" size="icon">
          <Link href={`/quan-ly-khach-hang/nhom-kh/${clientGroupId}`}>
            <MoveLeft className="size-6!" />
          </Link>
        </Button>
        <h1 className="text-[22px]">Nhóm: {clientGroup.client_group_name}</h1>
      </div>

      <div className="mt-4 py-4 md:ml-4 mb-4 md:rounded-xl bg-background flex flex-col flex-1">
        <div className="px-4 pb-4 flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-[22px]">Ship-to: {shipTo.ship_to_sap_name}</h1>
        </div>
        {/* Ship-to Product Table */}
        <Table
          className={cn(
            isLoading ||
              error ||
              (data?.items?.length ?? 0) === 0 ||
              (data?.items?.length ?? 0) >= 10
              ? "h-full"
              : ""
          )}
        >
          <TableHeader className="bg-sidebar">
            <TableRow>
              <TableHead className="text-center w-14">STT</TableHead>
              <TableHead>Tên Sản phẩm</TableHead>
              <TableHead>Sản phẩm SAP ID</TableHead>
              <TableHead>Đơn vị</TableHead>
              <TableHead>Giá tiền (VND)</TableHead>
              <TableHead className="w-14"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>{renderTableBody()}</TableBody>
        </Table>

        <div className="mt-4 flex flex-wrap gap-4 items-center justify-between px-4">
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
              <SelectContent align="end">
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
    </>
  );
}
