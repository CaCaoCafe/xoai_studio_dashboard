"use client";

import { Button } from "@/components/ui/button";
import {
  CalendarArrowDown,
  CalendarArrowUp,
  ChevronDown,
  FileInputIcon,
  SearchIcon,
  Trash2,
  CalendarRange,
} from "lucide-react";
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
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import PaginationControl from "@/components/pagination-control";
import OrderBadge from "./order-badge";
import { useEffect, useState } from "react";
import { useRouter } from "@bprogress/next";
import useSWR from "swr";
import {
  getOrderList,
  deleteOrderById,
  exportOrdersToExcel,
} from "@/lib/data/order";
import { Spinner } from "@/components/ui/spinner";
import { Icons } from "@/components/icons";
import { getErrorMessage } from "@/lib/error-message";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useSWRConfig } from "swr";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useDebounceValue } from "usehooks-ts";
import { Calendar } from "@/components/ui/calendar";
import { vi } from "date-fns/locale";
import { DateRange } from "react-day-picker";

interface OrderListProps {
  page: number;
}

export default function OrderList({ page }: OrderListProps) {
  const router = useRouter();
  const { mutate } = useSWRConfig();
  const [currentPage, setCurrentPage] = useState(page);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch] = useDebounceValue(searchQuery, 500);
  const [createdRange, setCreatedRange] = useState<DateRange | undefined>();
  const [deliveryRange, setDeliveryRange] = useState<DateRange | undefined>();
  const [sortBy, setSortBy] = useState<"created_at" | "delivery_date">(
    "created_at"
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [exportDateField, setExportDateField] = useState<
    "created_at" | "delivery_date"
  >("created_at");
  const [exportRange, setExportRange] = useState<DateRange | undefined>();

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, createdRange, deliveryRange, sortBy, sortOrder]);

  const createdFrom =
    createdRange?.from && createdRange?.to
      ? format(createdRange.from, "yyyy-MM-dd")
      : undefined;
  const createdTo = createdRange?.from
    ? format(createdRange.to ?? createdRange.from, "yyyy-MM-dd")
    : undefined;
  const deliveryFrom =
    deliveryRange?.from && deliveryRange?.to
      ? format(deliveryRange.from, "yyyy-MM-dd")
      : undefined;
  const deliveryTo = deliveryRange?.from
    ? format(deliveryRange.to ?? deliveryRange.from, "yyyy-MM-dd")
    : undefined;

  const { data, error, isLoading } = useSWR(
    [
      "orders",
      currentPage,
      rowsPerPage,
      debouncedSearch,
      createdFrom,
      createdTo,
      deliveryFrom,
      deliveryTo,
      sortBy,
      sortOrder,
    ],
    ([, page, size, q]) =>
      getOrderList(page, size, {
        q: q || undefined,
        created_at_from: createdFrom,
        created_at_to: createdTo,
        delivery_date_from: deliveryFrom,
        delivery_date_to: deliveryTo,
        sort_by: sortBy,
        sort_order: sortOrder,
      }),
    {
      shouldRetryOnError: false,
    }
  );

  // Calculate pagination
  const totalItems = data?.total ?? 0;
  const size = data?.size ?? rowsPerPage;
  const totalPages = Math.max(1, Math.ceil(totalItems / size));
  const startIndex = (currentPage - 1) * size;

  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    router.push(`/quan-ly-don-hang?trang=${newPage}`);
  };

  const handleDeleteClick = (e: React.MouseEvent, orderId: string) => {
    e.stopPropagation();
    setOrderToDelete(orderId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!orderToDelete) return;

    setIsDeleting(true);
    try {
      await deleteOrderById(orderToDelete);
      toast.success("Xóa đơn hàng thành công!");
      setDeleteDialogOpen(false);
      setOrderToDelete(null);
      mutate(["orders", currentPage, rowsPerPage]);
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail || "Có lỗi xảy ra khi xóa đơn hàng."
        )
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleExport = async () => {
    setExportDialogOpen(true);
  };

  const handleConfirmExport = async () => {
    if (!exportRange?.from || !exportRange?.to) {
      toast.error("Vui lòng chọn đầy đủ khoảng ngày từ - đến trước khi xuất file.");
      return;
    }

    const formattedFrom = format(exportRange.from, "yyyy-MM-dd");
    const formattedTo = format(exportRange.to, "yyyy-MM-dd");

    const payload =
      exportDateField === "created_at"
        ? {
            created_at_from: formattedFrom,
            created_at_to: formattedTo,
          }
        : {
            delivery_date_from: formattedFrom,
            delivery_date_to: formattedTo,
          };

    setIsExporting(true);
    try {
      const blob = await exportOrdersToExcel(payload);

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Danh-sach-don-hang_${format(new Date(), "dd-MM-yyyy")}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setExportDialogOpen(false);
      toast.success("Xuất file thành công!");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại sau."
        )
      );
    } finally {
      setIsExporting(false);
    }
  };
  // const formatCurrency = (amount: number | string) => {
  //   const numAmount = typeof amount === "string" ? parseFloat(amount) : amount;
  //   return new Intl.NumberFormat("en-US").format(numAmount);
  // };

  const renderTableBody = () => {
    if (isLoading) {
      return (
        <TableRow className="hover:bg-background">
          <TableCell
            colSpan={10}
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
            colSpan={10}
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
            colSpan={10}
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

    return data?.items?.map((order, idx) => {
      const rowIndex = startIndex + idx + 1;
      return (
        <TableRow
          key={order.id}
          onClick={() => router.push(`/quan-ly-don-hang/${order.id}`)}
          className="cursor-pointer hover:cursor-pointer"
        >
          <TableCell className="text-center">{rowIndex}</TableCell>
          <TableCell>{order.client_group_name || "-"}</TableCell>
          <TableCell>{order.client_zalo_name || "-"}</TableCell>
          <TableCell>{order.delivery_location || "-"}</TableCell>
          <TableCell>
            <OrderBadge variant={order.status} />
          </TableCell>
          <TableCell>{order.ship_to_sap_id || "-"}</TableCell>
          <TableCell>
            {order.delivery_date ? format(new Date(order.delivery_date), "HH:mm - dd/MM/yyyy") : "-"}
            {/* {format(
              new TZDate(order.delivery_date + "Z", "Asia/Ho_Chi_Minh"),
              "HH:mm dd/MM/yyyy"
            )} */}
          </TableCell>
          <TableCell>
            {format(new Date(order.created_at), "HH:mm - dd/MM/yyyy")}
            {/* {format(
              new TZDate(order.created_at + "Z", "Asia/Ho_Chi_Minh"),
              "HH:mm dd/MM/yyyy"
            )} */}
          </TableCell>
          <TableCell>{order.note === "-1" ? "-" : order.note || "-"}</TableCell>
          <TableCell>
            <Button
              variant="ghost"
              onClick={(e) => handleDeleteClick(e, order.id)}
            >
              <Trash2 className="text-destructive" />
            </Button>
          </TableCell>
        </TableRow>
      );
    });
  };

  return (
    <>
      <div className="md:ml-4 md:rounded-xl mb-4 bg-background flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 p-4">
          <h1 className="text-[22px]">Quản lý đơn hàng</h1>
          <Button 
            variant="outline" 
            className="text-primary border-[#0000003B]"
            onClick={handleExport}
            disabled={isExporting}
          >
            {isExporting ? (
              <>
                <Spinner className="mr-2" />
                Đang xử lý...
              </>
            ) : (
              <>
                <FileInputIcon />
                Xuất file
              </>
            )}
          </Button>
        </div>
        <div className="px-4 pb-4 flex flex-col md:flex-row md:items-center gap-2 w-full">
          <div className="flex flex-wrap gap-2 flex-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <ButtonGroup>
                  <Button variant="outline" className="h-9" size="sm">
                    Ngày tạo
                  </Button>
                  <Button size="icon-sm" variant="outline" className="h-9">
                    <ChevronDown />
                  </Button>
                </ButtonGroup>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-0 ml-4">
                <DropdownMenuItem
                  onClick={() => {
                    setSortBy("created_at");
                    setSortOrder("desc");
                  }}
                >
                  <CalendarArrowDown />
                  Mới nhất
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setSortBy("created_at");
                    setSortOrder("asc");
                  }}
                >
                  <CalendarArrowUp />
                  Cũ nhất
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                  <CalendarRange />
                  Từ - Đến
                </DropdownMenuItem>
                <div className="px-2 pb-2" onClick={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()}>
                  <Calendar
                    mode="range"
                    numberOfMonths={1}
                    selected={createdRange}
                    onSelect={setCreatedRange}
                    locale={vi}
                  />
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <ButtonGroup>
                  <Button variant="outline" className="h-9" size="sm">
                    Ngày giao hàng
                  </Button>
                  <Button size="icon-sm" variant="outline" className="h-9">
                    <ChevronDown />
                  </Button>
                </ButtonGroup>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-0">
                <DropdownMenuItem
                  onClick={() => {
                    setSortBy("delivery_date");
                    setSortOrder("desc");
                  }}
                >
                  <CalendarArrowDown />
                  Mới nhất
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setSortBy("delivery_date");
                    setSortOrder("asc");
                  }}
                >
                  <CalendarArrowUp />
                  Cũ nhất
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                  <CalendarRange />
                  Từ - Đến
                </DropdownMenuItem>
                <div className="px-2 pb-2" onClick={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()}>
                  <Calendar
                    mode="range"
                    numberOfMonths={1}
                    selected={deliveryRange}
                    onSelect={setDeliveryRange}
                    locale={vi}
                  />
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <InputGroup className="w-full md:w-auto lg:w-[360px] shadow">
            <InputGroupInput
              placeholder="Tìm kiếm đơn hàng"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton variant="ghost" size="icon-sm">
                <SearchIcon />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </div>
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
              <TableHead>Tên nhóm khách hàng</TableHead>
              <TableHead>Tên khách hàng</TableHead>
              <TableHead>Địa chỉ Ship-to</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Ship-to SAP ID</TableHead>
              <TableHead>Ngày giao hàng</TableHead>
              <TableHead>Ngày tạo</TableHead>
              <TableHead>Ghi chú</TableHead>
              <TableHead className="w-14"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>{renderTableBody()}</TableBody>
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
            onPageChange={handlePageChange}
          />
        </div>
      </div>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-destructive text-2xl">
              Thông báo
            </DialogTitle>
            <DialogDescription>
              Bạn có chắc chắn muốn xóa đơn hàng này không?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="pt-2">
            <DialogClose asChild>
              <Button variant="outline" disabled={isDeleting}>
                Hủy
              </Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Spinner className="mr-2" />
                  Đang xử lý...
                </>
              ) : (
                "Xóa đơn hàng"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={exportDialogOpen}
        onOpenChange={(open) => {
          setExportDialogOpen(open);
          if (!open) {
            setExportRange(undefined);
            setExportDateField("created_at");
          }
        }}
      >
        <DialogContent className="sm:max-w-[450px]">
          <DialogHeader>
            <DialogTitle className="text-2xl">Xuất file đơn hàng</DialogTitle>
            <DialogDescription>
              Chọn loại ngày và khoảng thời gian để xuất dữ liệu.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Loại ngày</p>
              <Select
                value={exportDateField}
                onValueChange={(value: "created_at" | "delivery_date") =>
                  setExportDateField(value)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="created_at">Ngày tạo</SelectItem>
                  <SelectItem value="delivery_date">Ngày giao hàng</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Khoảng thời gian từ - đến
              </p>
              <div className="rounded-md border p-2 flex justify-center">
                <Calendar
                  mode="range"
                  numberOfMonths={1}
                  selected={exportRange}
                  onSelect={setExportRange}
                  locale={vi}
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" disabled={isExporting}>
                Hủy
              </Button>
            </DialogClose>
            <Button onClick={handleConfirmExport} disabled={isExporting}>
              {isExporting ? (
                <>
                  <Spinner className="mr-2" />
                  Đang xử lý...
                </>
              ) : (
                "Xuất file"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
