"use client";

import { Button } from "@/components/ui/button";
import { ClientGroup } from "@/lib/data/client-group";
import { ImportIcon, MoveLeft, PlusIcon, Trash2Icon } from "lucide-react";
import Link from "next/link";
import { useState, useMemo } from "react";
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
  importGroupShipToProductsFromExcel,
} from "@/lib/data/group-ship-to-products";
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
import { toast } from "sonner";
import { mutate } from "swr";
import { GroupShipTo } from "@/lib/data/group-ship-tos";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  getGroupProductList,
  GroupProduct,
} from "@/lib/data/group-products";
import { createGroupShipToProduct } from "@/lib/data/group-ship-to-products";
import { useDebounceValue } from "usehooks-ts";
import { ImportDialog } from "@/components/import-dialog";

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

  const isMobile = useIsMobile();

  const {
    data,
    error,
    isLoading,
    mutate: localMutate,
  } = useSWR(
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

  const DeleteShipToProductDialog = ({
    id,
    productName,
    trigger,
  }: {
    id: string;
    productName: string;
    trigger: React.ReactNode;
  }) => {
    const [open, setOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
      setIsDeleting(true);
      try {
        await deleteGroupShipToProduct(id);
        toast.success("Xóa sản phẩm thành công!");
        setOpen(false);
        mutate(["group-ship-to-products", shipToId, currentPage, rowsPerPage]);
      } catch (error: any) {
        toast.error(
          getErrorMessage(
            error?.response?.data?.detail ||
              "Có lỗi xảy ra, vui lòng thử lại sau"
          )
        );
      } finally {
        setIsDeleting(false);
      }
    };

    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>{trigger}</DialogTrigger>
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
              <Button variant="outline" disabled={isDeleting}>
                Hủy
              </Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Spinner className="mr-2" />
                  Đang xử lý...
                </>
              ) : (
                "Xóa sản phẩm"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  };

  const AddProductCombobox = () => {
    const [open, setOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [isAdding, setIsAdding] = useState(false);
    const [debouncedSearch] = useDebounceValue(searchQuery, 500);

    const { data: productsData, isLoading: isLoadingProducts } = useSWR(
      open ? ["group-products-search", clientGroupId, debouncedSearch] : null,
      ([, groupId, query]) =>
        getGroupProductList(groupId, 1, 50, {
          q: query.trim() || undefined,
        }),
      {
        shouldRetryOnError: false,
        keepPreviousData: true,
        revalidateOnFocus: false,
      }
    );

    // Get existing product IDs from ship-to products
    const existingProductIds = useMemo(() => {
      if (!data?.items) return new Set<string>();
      return new Set(
        data.items
          .map((item) => item.group_product?.id)
          .filter((id): id is string => !!id)
      );
    }, [data?.items]);

    // Filter out products that are already added
    const availableProducts = useMemo(() => {
      if (!productsData?.items) return [];
      return productsData.items.filter(
        (product) => !existingProductIds.has(product.id)
      );
    }, [productsData?.items, existingProductIds]);

    const handleSelectProduct = async (product: GroupProduct) => {
      setIsAdding(true);
      toast.promise(
        createGroupShipToProduct({
          group_ship_to_id: shipToId,
          group_product_id: product.id,
        }),
        {
          loading: "Đang xử lý...",
          success: () => {
            setOpen(false);
            setSearchQuery("");
            setIsAdding(false);
            mutate([
              "group-ship-to-products",
              shipToId,
              currentPage,
              rowsPerPage,
            ]);
            return "Thêm sản phẩm thành công!";
          },
          error: (e) => {
            setIsAdding(false);
            const message = getErrorMessage(
              e?.response?.data?.detail ||
                "Có lỗi xảy ra, vui lòng thử lại sau."
            );
            return message;
          },
        }
      );
    };

    const ProductList = useMemo(
      () => (
        <Command shouldFilter={false} className="h-full">
          <CommandInput
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onValueChange={setSearchQuery}
          />
          <CommandList className="max-h-[55vh] md:max-h-[300px]">
            {isLoadingProducts && (
              <div className="flex items-center justify-center py-6 text-sm text-muted-foreground">
                <Spinner className="mr-2" />
                Đang tải dữ liệu...
              </div>
            )}
            {!isLoadingProducts && (
              <>
                <CommandEmpty>Không có sản phẩm nào.</CommandEmpty>
                <CommandGroup>
                  {availableProducts.map((product) => (
                    <CommandItem
                      key={product.id}
                      value={product.id}
                      onSelect={() => handleSelectProduct(product)}
                      disabled={isAdding}
                    >
                      <div className="flex flex-col gap-1 w-full">
                        <span className="font-medium">
                          {product.product_name_full || product.product_name}
                        </span>
                        <div className="flex gap-2 text-xs text-muted-foreground justify-between">
                          <span>SAP ID: {product.product_sap_id}</span>
                          {/* <span>
                            {Number(product.price).toLocaleString("en-US")} VND
                          </span> */}
                        </div>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      ),
      [searchQuery, availableProducts, isLoadingProducts, isAdding]
    );

    if (isMobile) {
      return (
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger asChild>
            <Button size="icon-sm" className="bg-[#B54F2C]">
              <PlusIcon />
            </Button>
          </DrawerTrigger>
          <DrawerContent className="h-[65vh]">
            <DrawerTitle className="hidden">Thêm sản phẩm</DrawerTitle>
            <DrawerDescription className="hidden">
              Chọn sản phẩm để thêm vào ship-to
            </DrawerDescription>
            <div className="flex flex-col h-full">{ProductList}</div>
          </DrawerContent>
        </Drawer>
      );
    }

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button size="sm" className="bg-[#B54F2C]">
            <PlusIcon />
            Thêm sản phẩm
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[400px] p-0" align="end">
          {ProductList}
        </PopoverContent>
      </Popover>
    );
  };

  const renderTableBody = () => {
    if (isLoading) {
      return (
        <TableRow className="hover:bg-background">
          <TableCell
            colSpan={7}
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
            colSpan={7}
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
          <TableCell>{product.product_name_full || product.product_name}</TableCell>
          <TableCell>{product.product_sap_id}</TableCell>
          <TableCell>{product.dictionaries || "-"}</TableCell>
          <TableCell>{item.max_qty && item.max_qty > 0 ? item.max_qty : "-"}</TableCell>
          <TableCell>{product.sap_unit || product.sell_unit || "-"}</TableCell>
          <TableCell>
            <DeleteShipToProductDialog
              id={item.id}
              productName={product.product_name_full || product.product_name}
              trigger={
                <Button
                  size="icon-sm"
                  variant="ghost"
                  className="mx-auto block"
                >
                  <Trash2Icon className="text-destructive" />
                </Button>
              }
            />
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
        <div className="px-4 pb-4 flex flex-col">
          <h1 className="text-lg pb-4">
            Ship-to: {shipTo.ship_to_sap_name} - {shipTo.ship_to_sap_id}
          </h1>
          <div className="pt-4 border-t flex gap-2 items-center justify-between">
            <h1 className="text-lg">Danh sách sản phẩm đã mua</h1>

            <div className="flex gap-2">
              <ImportDialog
                title="Nhập danh sách sản phẩm đã mua"
                trigger={
                  <Button
                    className="text-primary border-[#0000003B]"
                    variant="outline"
                    size={isMobile ? "icon-sm" : "sm"}
                  >
                    <ImportIcon />
                    {!isMobile && "Nhập danh sách đã mua"}
                  </Button>
                }
                onSubmit={async (file) => {
                  const toastId = toast.loading("Đang tải lên tệp tin...");
                  try {
                    const res = await importGroupShipToProductsFromExcel({
                      client_group_id: clientGroupId,
                      group_ship_to_id: shipToId,
                      file,
                    });

                    toast.success(
                      `Tải lên thành công ${res.total_linked} sản phẩm!`,
                      {
                        id: toastId,
                      }
                    );

                    localMutate();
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
              <AddProductCombobox />
            </div>
          </div>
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
              <TableHead>Tên gọi khác</TableHead>
              <TableHead>SL lớn nhất từng mua</TableHead>
              <TableHead>Đơn vị</TableHead>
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
