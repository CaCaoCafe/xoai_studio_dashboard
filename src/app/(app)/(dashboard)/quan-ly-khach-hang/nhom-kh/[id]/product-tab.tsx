"use client";

import { Button } from "@/components/ui/button";
import {
  ArrowDownAz,
  ArrowDownZA,
  ChevronDown,
  ImportIcon,
  PencilLineIcon,
  Plus,
  Trash2Icon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ButtonGroup } from "@/components/ui/button-group";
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
import PaginationControl from "@/components/pagination-control";
import { useState, useEffect } from "react";
import {
  CreateProductDialog,
  EditProductDialog,
  DeleteProductDialog,
} from "./product-dialogs";
import { ImportDialog } from "@/components/import-dialog";
import { toast } from "sonner";
import useSWR from "swr";
import {
  getGroupProductList,
  ImportGroupProductsFromExcel,
} from "@/lib/data/group-products";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/lib/error-message";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import { useDebounceValue } from "usehooks-ts";

interface ProductTabProps {
  clientGroupId: string;
  searchQuery?: string;
}

export default function ProductTab({
  clientGroupId,
  searchQuery = "",
}: ProductTabProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [debouncedSearch] = useDebounceValue(searchQuery, 500);
  const [sortProduct, setSortProduct] = useState<"asc" | "desc">("desc");

  // Reset to page 1 when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, sortProduct]);

  const { data, error, isLoading, mutate } = useSWR(
    [
      "group-products",
      clientGroupId,
      currentPage,
      rowsPerPage,
      debouncedSearch,
      sortProduct,
    ],
    ([, groupId, page, size, q]) =>
      getGroupProductList(groupId, page, size, {
        q: q || undefined,
        sort_product: sortProduct,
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

  // Handle rows per page change
  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  //   const handlePageChange = (newPage: number) => {
  //     setCurrentPage(newPage);
  //     router.push(
  //       `/quan-ly-khach-hang/nhom-kh/${clientGroupId}?tab=product&trang=${newPage}`
  //     );
  //   };

  const formatPrice = (price: string) => {
    return Number(price).toLocaleString("en-US");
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
            colSpan={7}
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

    return data?.items?.map((product, idx) => {
      const rowIndex = startIndex + idx + 1;
      return (
        <TableRow key={product.id}>
          <TableCell className="text-center">{rowIndex}</TableCell>
          <TableCell>{product.product_name_full || product.product_name}</TableCell>
          <TableCell>{product.product_sap_id}</TableCell>
          <TableCell>{product.dictionaries || "-"}</TableCell>
          <TableCell>{product.sap_unit || "-"}</TableCell>
          <TableCell>{product.sell_unit || "-"}</TableCell>
          {/* <TableCell>{formatPrice(product.price)}</TableCell> */}
          <TableCell>
            <ButtonGroup className="justify-self-center">
              <EditProductDialog
                product={product}
                trigger={
                  <Button size="icon-sm" variant="ghost">
                    <PencilLineIcon />
                  </Button>
                }
              />
              <DeleteProductDialog
                id={product.id}
                trigger={
                  <Button size="icon-sm" variant="ghost">
                    <Trash2Icon className="text-destructive" />
                  </Button>
                }
              />
            </ButtonGroup>
          </TableCell>
        </TableRow>
      );
    });
  };

  return (
    <>
      <div className="p-4 flex items-center flex-col-reverse md:flex-row gap-4 justify-between">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <ButtonGroup>
              <Button variant="outline" size="sm">
                Lọc tên sản phẩm
              </Button>
              <Button size="icon-sm" variant="outline">
                <ChevronDown />
              </Button>
            </ButtonGroup>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[120px]">
            <DropdownMenuItem
              onClick={() => {
                setSortProduct("asc");
              }}
            >
              <ArrowDownAz />
              Từ A-Z
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                setSortProduct("desc");
              }}
            >
              <ArrowDownZA />
              Từ Z-A
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <ImportDialog
            title="Nhập tệp tin sản phẩm"
            trigger={
              <Button
                className="text-primary border-[#0000003B] w-full md:w-auto"
                variant="outline"
                size="sm"
              >
                <ImportIcon />
                Nhập danh sách sản phẩm
              </Button>
            }
            onSubmit={async (file) => {
              const toastId = toast.loading("Đang tải lên tệp tin...");
              try {
                const res = await ImportGroupProductsFromExcel({
                  client_group_id: clientGroupId,
                  file,
                });

                toast.success(
                  `Tải lên thành công ${res.total_imported} sản phẩm!`,
                  {
                    id: toastId,
                  }
                );

                mutate();
              } catch (e: any) {
                const message = getErrorMessage(
                  e?.response?.data?.detail ||
                    "Có lỗi xảy ra, vui lòng thử lại sau."
                );

                toast.error(message, {
                  id: toastId,
                });

                throw e;
              }
            }}
          />
          <CreateProductDialog
            clientGroupId={clientGroupId}
            trigger={
              <Button className="bg-[#B54F2C] w-full md:w-auto" size="sm">
                <Plus />
                Tạo sản phẩm
              </Button>
            }
          />
        </div>
      </div>

      {/* Product Table */}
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
            <TableHead>Tên gọi khác</TableHead>
            <TableHead>Đơn vị SAP</TableHead>
            <TableHead>Đơn vị bán hàng</TableHead>
            {/* <TableHead>Giá tiền (VND)</TableHead> */}
            <TableHead className="w-[160px] text-center">Hành động</TableHead>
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
    </>
  );
}
