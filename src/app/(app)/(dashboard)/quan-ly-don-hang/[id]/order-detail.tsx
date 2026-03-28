"use client";

import NotFound from "@/components/not-found";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { DatePicker } from "@/components/ui/date-picker";
import { type Order, type OrderItem } from "@/lib/data/order";
import {
  Check,
  ChevronLeft,
  MessageSquareTextIcon,
  MessageSquareWarningIcon,
  PlusIcon,
  SearchIcon,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEffect, useMemo, useRef, useState } from "react";
import useSWR from "swr";
import { confirmOrder, getOrderById, updateOrderById } from "@/lib/data/order";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/lib/error-message";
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
import { cn } from "@/lib/utils";
import { Icons } from "@/components/icons";
import {
  CreateFeedbackDialog,
  FeedbackList,
} from "@/components/feedback-dialogs";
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
  DrawerTrigger,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";
import { useDebounceValue } from "usehooks-ts";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { useRouter } from "next/navigation";
import {
  getGroupProductList,
  GroupProduct,
} from "@/lib/data/group-products";
import { format } from "date-fns";

interface OrderDetailProps {
  id: string;
}

const orderFormSchema = z.object({
  orderDeliveryLocation: z
    .string()
    .min(1, "Địa chỉ không được bỏ trống")
    .max(255, "Địa chỉ tối đa 255 ký tự"),
  deliveryDate: z.date().optional(),
  note: z.string().max(100, "Ghi chú tối đa 100 ký tự").optional(),
});

type OrderFormData = z.infer<typeof orderFormSchema>;

const getStatusLabel = (status: Order["status"]) => {
  const statusMap = {
    creating: "Đang tạo phản hồi",
    pending: "Chờ duyệt phản hồi",
    done: "Đã phản hồi khách hàng",
    confirmed: "Duyệt phản hồi",
    cancelled: "Đã hủy",
    quantity_warning: "Cảnh báo số lượng",
  };
  return statusMap[status] || status;
};

function parseApiDateTimeWithoutTimezone(value?: string | null): Date | undefined {
  if (!value) return undefined;

  const match = value.match(
    /^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2})(?::(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?)?)?/
  );

  if (!match) {
    const fallback = new Date(value);
    return Number.isNaN(fallback.getTime()) ? undefined : fallback;
  }

  const [, y, m, d, hh = "0", mm = "0", ss = "0", ms = "0"] = match;
  return new Date(
    Number(y),
    Number(m) - 1,
    Number(d),
    Number(hh),
    Number(mm),
    Number(ss),
    Number(ms.padEnd(3, "0"))
  );
}

function formatDateTimeWithoutTimezone(value?: Date): string | undefined {
  if (!value) return undefined;
  return format(value, "yyyy-MM-dd'T'HH:mm:ss");
}

export default function OrderDetail({ id }: OrderDetailProps) {
  const router = useRouter();
  const {
    data: order,
    error,
    isLoading,
    mutate,
  } = useSWR(["order", id], ([, orderId]) => getOrderById(orderId), {
    shouldRetryOnError: false,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [searchQuery, setSearchQuery] = useState("");
  const [deliveryDate, setDeliveryDate] = useState<Date | undefined>(undefined);
  const [status, setStatus] = useState<Order["status"]>("pending");
  const [items, setItems] = useState<OrderItem[]>([]);
  const [originalItems, setOriginalItems] = useState<OrderItem[]>([]);
  const [totalAmount, setTotalAmount] = useState<string>("0");
  const [isSaving, setIsSaving] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isFeedbackProcessing, setIsFeedbackProcessing] = useState(false);
  const isMobile = useIsMobile();
  const isCreating = status === "creating" || isFeedbackProcessing;
  const pollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const {
    register,
    reset,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<OrderFormData>({
    resolver: zodResolver(orderFormSchema),
  });

  // Update form when order data is loaded
  useMemo(() => {
    if (order) {
      const dateObj = parseApiDateTimeWithoutTimezone(order.delivery_date);
      setDeliveryDate(dateObj);
      setStatus(order.status);
      setItems(order.items || []);
      setOriginalItems(order.items || []);
      setTotalAmount(order.total_amount);
      reset({
        orderDeliveryLocation: order.delivery_location || "",
        deliveryDate: dateObj as Date,
        note: order.note === "-1" ? "" : order.note || "",
      });
    }
  }, [order, reset]);

  const filteredItems = useMemo(() => {
    if (!items.length) return [];
    return items.filter(
      (item) =>
        item.product_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.includes(searchQuery),
    );
  }, [items, searchQuery]);

  const totalPages = Math.ceil(filteredItems.length / rowsPerPage);

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredItems.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredItems, currentPage, rowsPerPage]);

  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  const clearRealtimePolling = () => {
    if (pollTimeoutRef.current) {
      clearTimeout(pollTimeoutRef.current);
      pollTimeoutRef.current = null;
    }

    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current);
      pollIntervalRef.current = null;
    }
  };

  const isOrderNotFoundError = (error: any) => {
    const statusCode = error?.response?.status;
    const detail = error?.response?.data?.detail;

    if (statusCode === 404) return true;
    if (typeof detail === "string" && detail.includes("ORDER_NOT_FOUND")) {
      return true;
    }

    return false;
  };

  const OrderNotFoundState = () => (
    <div className="md:ml-4 md:rounded-xl mb-4 bg-background flex-1 flex items-center justify-center">
      <div className="text-center space-y-4 px-4">
        <h2 className="text-xl font-semibold">Đơn hàng không tồn tại</h2>
        <Button asChild>
          <Link href="/quan-ly-don-hang">Quay về danh sách đơn hàng</Link>
        </Button>
      </div>
    </div>
  );

  const startDelayedRealtimeCheck = () => {
    clearRealtimePolling();

    pollTimeoutRef.current = setTimeout(() => {
      const pollOrderStatus = async () => {
        try {
          const latest = await mutate();
          if (latest?.status && latest.status !== "creating") {
            setIsFeedbackProcessing(false);
            clearRealtimePolling();
            router.replace("/quan-ly-don-hang");
          }
        } catch (error: any) {
          if (isOrderNotFoundError(error)) {
            setIsFeedbackProcessing(false);
            clearRealtimePolling();
            router.replace("/quan-ly-don-hang");
            return;
          }

          // keep polling on next interval tick for transient errors
        }
      };

      pollOrderStatus();
      pollIntervalRef.current = setInterval(pollOrderStatus, 3000);
    }, 10000);
  };

  useEffect(() => {
    return () => {
      clearRealtimePolling();
    };
  }, []);

  const handleConfirmOrder = async () => {
    if (!order || !["pending", "quantity_warning"].includes(status)) return;
    setIsConfirming(true);
    try {
      await confirmOrder(order.id);
      setStatus("confirmed");
      toast.success("Duyệt đơn hàng thành công!");
      await mutate();
      router.refresh();
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail ||
            "Có lỗi xảy ra khi Duyệt đơn hàng.",
        ),
      );
    } finally {
      setIsConfirming(false);
    }
  };

  const handleQuantityChange = (itemId: string, newQuantity: string) => {
    const updatedItems = items.map((item) =>
      item.id === itemId ? { ...item, quantity: newQuantity } : item,
    );
    setItems(updatedItems);

    // Calculate new total amount
    // const total = updatedItems.reduce((sum, item) => {
    //   const quantity = parseFloat(item.quantity) || 0;
    //   const price = parseFloat(item.price) || 0;
    //   return sum + quantity * price;
    // }, 0);

    // const totalStr = Math.round(total).toString();
    // setTotalAmount(totalStr);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US").format(amount);
  };

  const AddProductCombobox = ({ disabled }: { disabled?: boolean }) => {
    const [open, setOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [isAdding, setIsAdding] = useState(false);
    const [debouncedSearch] = useDebounceValue(searchQuery, 500);

    const { data: productsData, isLoading: isLoadingProducts } = useSWR(
      open && order?.client_group_id
        ? ["products-search", order.client_group_id, debouncedSearch]
        : null,
      ([, groupId, query]) =>
        getGroupProductList(groupId, 1, 50, {
          q: query.trim() || undefined,
        }),
      {
        shouldRetryOnError: false,
        keepPreviousData: true,
        revalidateOnFocus: false,
      },
    );

    // Get existing product IDs from order items
    const existingProductIds = useMemo(() => {
      if (!items.length) return new Set<string>();
      return new Set(
        items
          .map((item) => item.group_product_id)
          .filter((id): id is string => !!id),
      );
    }, [items]);

    // Filter out products that are already in the order
    const availableProducts = useMemo(() => {
      if (!productsData?.items) return [];
      return productsData.items.filter(
        (product) => !existingProductIds.has(product.id),
      );
    }, [productsData?.items, existingProductIds]);

    const handleSelectProduct = async (product: GroupProduct) => {
      // Create a new order item from the selected product
      const newItem: OrderItem = {
        id: `temp-${Date.now()}-${product.id}`, // Temporary ID for display
        order_id: order?.id || "",
        group_product_id: product.id,
        product_sap_id: product.product_sap_id,
        product_name: product.product_name,
        product_name_full: product.product_name_full,
        customer_input_name: null,
        agent_input_package: null,
        quantity: "1", // Default quantity
        price: product.price,
        sap_unit: product.sap_unit || "",
      };

      // Add the new item to the list
      const updatedItems = [...items, newItem];
      setItems(updatedItems);

      // Recalculate total amount
      // const total = updatedItems.reduce((sum, item) => {
      //   const quantity = parseFloat(item.quantity) || 0;
      //   const price = parseFloat(item.price) || 0;
      //   return sum + quantity * price;
      // }, 0);
      // setTotalAmount(Math.round(total).toString());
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
      [searchQuery, availableProducts, isLoadingProducts, isAdding],
    );

    if (isMobile) {
      return (
        <Drawer
          open={open}
          onOpenChange={(nextOpen) => {
            if (disabled) return;
            setOpen(nextOpen);
          }}
        >
          <DrawerTrigger asChild>
            <Button className="w-full md:w-auto" disabled={disabled}>
              <PlusIcon />
              Thêm sản phẩm
            </Button>
          </DrawerTrigger>
          <DrawerContent className="h-[65vh]">
            <DrawerTitle className="hidden">Thêm sản phẩm</DrawerTitle>
            <DrawerDescription className="hidden">
              Chọn sản phẩm để thêm vào đơn hàng
            </DrawerDescription>
            <div className="flex flex-col h-full">{ProductList}</div>
          </DrawerContent>
        </Drawer>
      );
    }

    return (
      <Popover
        open={open}
        onOpenChange={(nextOpen) => {
          if (disabled) return;
          setOpen(nextOpen);
        }}
      >
        <PopoverTrigger asChild>
          <Button className="w-full md:w-auto" disabled={disabled}>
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

  const hasUnsavedChanges = (excludeItemId?: string) => {
    // Check form fields
    if (isDirty) return true;

    // Filter out the item we want to exclude from change detection
    const itemsToCheck = excludeItemId
      ? items.filter((item) => item.id !== excludeItemId)
      : items;
    const originalToCheck = excludeItemId
      ? originalItems.filter((item) => item.id !== excludeItemId)
      : originalItems;

    // Check if items have changed (excluding the one being deleted)
    if (itemsToCheck.length !== originalToCheck.length) return true;

    const itemsChanged = itemsToCheck.some((item) => {
      const original = originalToCheck.find((o) => o.id === item.id);
      if (!original) return true;
      return item.quantity !== original.quantity;
    });

    return itemsChanged;
  };

  const handleDeleteTempProduct = (itemId: string) => {
    // Delete temporary product directly without API call
    const updatedItems = items.filter((item) => item.id !== itemId);
    setItems(updatedItems);

    // Recalculate total
    const total = updatedItems.reduce((sum, item) => {
      const quantity = parseFloat(item.quantity) || 0;
      const price = parseFloat(item.price) || 0;
      return sum + quantity * price;
    }, 0);
    setTotalAmount(Math.round(total).toString());
  };

  const handleDeleteProduct = async (itemId: string) => {
    if (!order) return;

    try {
      setIsSaving(true);

      const updatedItems = items.filter((item) => item.id !== itemId);

      // Recalculate total
      // const total = updatedItems.reduce((sum, item) => {
      //   const quantity = parseFloat(item.quantity) || 0;
      //   const price = parseFloat(item.price) || 0;
      //   return sum + quantity * price;
      // }, 0);
      // const newTotal = Math.round(total).toString();

      const itemsToUpdate = updatedItems.map((item) => ({
        id: item.id,
        group_product_id: item.group_product_id,
        product_sap_id: item.product_sap_id,
        product_name: item.product_name_full || item.product_name,
        product_name_full: item.product_name_full || item.product_name,
        customer_input_name: item.customer_input_name,
        agent_input_package: item.agent_input_package,
        quantity: item.quantity,
        price: item.price,
        sap_unit: item.sap_unit,
      }));

      await updateOrderById(order.id, {
        items: itemsToUpdate,
        // total_amount: newTotal,
      });

      await mutate();
      toast.success("Xóa sản phẩm thành công!");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail ||
            "Có lỗi xảy ra, vui lòng thử lại sau.",
        ),
      );
    } finally {
      setIsSaving(false);
    }
  };

  const onSubmit = async (data: OrderFormData) => {
    if (!order) return;

    try {
      setIsSaving(true);

      // Map items to include only necessary fields
      // For temporary items (starting with "temp-"), omit the id
      const updatedItems = items.map((item) => {
        const itemData = {
          group_product_id: item.group_product_id,
          product_sap_id: item.product_sap_id,
          product_name: item.product_name_full || item.product_name,
          product_name_full: item.product_name_full || item.product_name,
          customer_input_name: item.customer_input_name,
          agent_input_package: item.agent_input_package,
          quantity: item.quantity,
          price: item.price,
          sap_unit: item.sap_unit,
        };

        // Only include id for existing items (not temporary ones)
        if (!item.id.startsWith("temp-")) {
          return {
            id: item.id,
            ...itemData,
          };
        }

        return itemData;
      });

      // If note is empty and original note was "-1", keep it as "-1"
      const noteValue =
        data.note === "" && order.note === "-1" ? "-1" : data.note;

      await updateOrderById(order.id, {
        delivery_location: data.orderDeliveryLocation,
        // status: status,
        delivery_date: formatDateTimeWithoutTimezone(deliveryDate),
        // total_amount: totalAmount,
        note: noteValue,
        items: updatedItems,
      });
      await mutate();
      toast.success("Lưu chỉnh sửa thành công!");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail ||
            "Có lỗi xảy ra, vui lòng thử lại sau.",
        ),
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="md:ml-4 md:rounded-xl mb-4 bg-background flex-1 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <Spinner />
          Đang tải dữ liệu...
        </div>
      </div>
    );
  }

  if (error) {
    if (isOrderNotFoundError(error)) {
      return <OrderNotFoundState />;
    }

    return (
      <div className="md:ml-4 md:rounded-xl mb-4 bg-background flex-1 flex items-center justify-center">
        <div className="text-red-500">
          {getErrorMessage(
            (error as any)?.response?.data?.detail ||
              "Có lỗi xảy ra, vui lòng thử lại.",
          )}
        </div>
      </div>
    );
  }

  if (!order) {
    return <OrderNotFoundState />;
  }

  return (
    <div className="md:ml-4 md:rounded-xl mb-4 flex-1 flex flex-col">
      <div className="w-full p-4 bg-background rounded-t-xl flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" asChild>
            <Link href=".">
              <ChevronLeft className="size-6" />
            </Link>
          </Button>
          <h1 className="text-[22px]">{order.delivery_location || "-"}</h1>
        </div>

        <div className="w-full md:w-auto flex flex-col-reverse md:flex-row gap-2 items-center">
          <CreateFeedbackDialog
            orderId={id}
            userMessageContent={order.user_message_content || null}
            disabled={isCreating}
            onSubmitStart={() => {
              setIsFeedbackProcessing(true);
              startDelayedRealtimeCheck();
            }}
            onSubmitResult={(success) => {
              if (!success) {
                setIsFeedbackProcessing(false);
                clearRealtimePolling();
                return;
              }
            }}
            onCreated={async () => {
              await mutate();
            }}
            trigger={
              <Button
                variant="outline"
                className="border-[#0000003B] text-primary w-full md:w-auto"
                disabled={isCreating}
              >
                {isCreating ? <Spinner /> : <MessageSquareWarningIcon />}
                Góp ý
              </Button>
            }
          />          
          <FeedbackList
            orderId={order.id}
            trigger={
              <Button
                variant="outline"
                className="border-[#0000003B] text-primary w-full md:w-auto whitespace-normal"
                disabled={isCreating}
              >
                <MessageSquareTextIcon />
                Xem danh sách đã góp ý
              </Button>
            }
          />
          <Button
            onClick={handleSubmit(onSubmit)}
            disabled={isSaving || isCreating}
            className="w-full md:w-auto"
          >
            {isSaving && <Spinner />}
            {isSaving ? "Đang xử lý..." : "Lưu chỉnh sửa"}
          </Button>
        </div>
      </div>

      {/* form */}
      <div className="bg-background p-4 grid grid-cols-1 md:grid-cols-2 gap-4 rounded-b-xl">
        <div className="grid grid-cols-1 gap-4 place-content-start">
          <Field className="gap-1">
            <FieldLabel>Địa chỉ Ship-to</FieldLabel>
            <Input
              {...register("orderDeliveryLocation")}
              className={cn(
                "h-10 disabled:bg-[#0000000D] border-[#0000001A]",
                errors.orderDeliveryLocation && "border-destructive",
              )}
            />
            {errors.orderDeliveryLocation && (
              <p className="text-sm text-destructive">
                {errors.orderDeliveryLocation.message}
              </p>
            )}
          </Field>

          <Field className="gap-1">
            <FieldLabel>Ngày giao hàng</FieldLabel>
            <DatePicker
              placeholder="Chọn ngày"
              value={deliveryDate}
              displayFormat="HH:mm - dd/MM/yyyy"
              onChange={(date) => {
                if (!date) {
                  setDeliveryDate(undefined);
                  return;
                }

                const nextDate = new Date(date);
                if (deliveryDate) {
                  // Preserve existing time because picker only changes date.
                  nextDate.setHours(
                    deliveryDate.getHours(),
                    deliveryDate.getMinutes(),
                    deliveryDate.getSeconds(),
                    deliveryDate.getMilliseconds()
                  );
                }

                setDeliveryDate(nextDate);
                setValue("deliveryDate", nextDate);
              }}
              className="h-10"
            />
          </Field>

          <Field className="gap-1">
            <FieldLabel>Ghi chú</FieldLabel>
            <Input
              {...register("note")}
              className={cn(
                "h-10 disabled:bg-[#0000000D] border-[#0000001A]",
                errors.note && "border-destructive",
              )}
              placeholder="Nhập ghi chú..."
            />
            {errors.note && (
              <p className="text-sm text-destructive">{errors.note.message}</p>
            )}
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 place-content-start">
          <Field className="gap-1">
            <FieldLabel>Ship-to SAP ID</FieldLabel>
            <Input
              value={order.ship_to_sap_id || "-"}
              disabled
              className="h-10 disabled:bg-[#0000000D] border-[#0000001A]"
            />
          </Field>

          <Field className="gap-1">
            <FieldLabel>Trạng thái</FieldLabel>
            <div className="flex gap-2">
              <Input
                value={getStatusLabel(status)}
                disabled
                className="h-10 disabled:bg-[#0000000D] border-[#0000001A]"
              />
              <Button
                onClick={handleConfirmOrder}
                disabled={
                  isConfirming ||
                  !["pending", "quantity_warning"].includes(status) ||
                  isCreating
                }
                className="h-10 whitespace-nowrap"
              >
                {isConfirming && <Spinner />}
                Duyệt đơn hàng
              </Button>
            </div>
          </Field>

          <Field className="gap-1">
            <FieldLabel>Tin nhắn của khách hàng</FieldLabel>
            <Input
              value={order.user_message_content || "-"}
              disabled
              className="h-10 disabled:bg-[#0000000D] border-[#0000001A]"
            />
          </Field>
        </div>
      </div>

      {/* table */}
      <div className="mt-4 bg-background rounded-xl flex flex-col flex-1">
        <div className="p-4 rounded-t-xl flex flex-col md:flex-row items-center justify-between gap-4">
          <h2 className="text-lg font-medium shrink-0">Danh sách sản phẩm</h2>
          <div className="w-full flex flex-col md:flex-row gap-2 items-center justify-end">
            <AddProductCombobox disabled={isCreating} />
          </div>
        </div>
        <Table
          className={cn(
            (paginatedItems.length >= 10 || paginatedItems.length === 0) &&
              "h-full",
          )}
        >
          <TableHeader className="bg-sidebar">
            <TableRow>
              <TableHead className="text-center w-14">STT</TableHead>
              <TableHead>SAP ID</TableHead>
              <TableHead>Tên SP khách đặt</TableHead>
              <TableHead>Tên SP Agent chọn</TableHead>
              <TableHead className="w-28 md:w-3xs">Số lượng</TableHead>
              <TableHead>Đơn vị Agent chọn</TableHead>
              <TableHead>Đơn vị SAP</TableHead>
              {/* <TableHead>Giá</TableHead> */}
              <TableHead className="w-14"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedItems.length === 0 ? (
              <TableRow className="hover:bg-background">
                <TableCell
                  colSpan={8}
                  className="text-center py-6 text-muted-foreground hover:bg-background"
                >
                  <div className="flex flex-col items-center gap-4 text-muted-foreground">
                    <Icons.empty />
                    <span>Không có dữ liệu</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              paginatedItems.map((item, index) => {
                const stt = (currentPage - 1) * rowsPerPage + index + 1;
                return (
                  <TableRow key={item.id}>
                    <TableCell className="text-center">{stt}</TableCell>
                    <TableCell>{item.product_sap_id || "-"}</TableCell>
                    <TableCell>
                      {item.customer_input_name || "-"}
                    </TableCell>
                    <TableCell>
                      {item.product_sap_id ? (item.product_name_full || item.product_name) : "-"}
                    </TableCell>
                    <TableCell>
                      <Input
                        type={item.product_sap_id ? "number" : "text"}
                        min={1}
                        value={item.product_sap_id ? item.quantity : "-"}
                        onChange={(e) =>
                          handleQuantityChange(item.id, e.target.value)
                        }
                        disabled={!item.product_sap_id}
                        className="shadow-none rounded h-9"
                      />
                    </TableCell>
                    <TableCell>{item.agent_input_package || "-"}</TableCell>
                    <TableCell className="capitalize">
                      {item.product_sap_id ? item.sap_unit : "-"}
                    </TableCell>
                    {/* <TableCell>
                      {formatCurrency(parseFloat(item.price))}
                    </TableCell> */}
                    <TableCell>
                      {item.id.startsWith("temp-") ? (
                        <Button
                          size="icon"
                          variant="ghost"
                          disabled={isCreating}
                          onClick={() => handleDeleteTempProduct(item.id)}
                        >
                          <Trash2 className="text-destructive" />
                        </Button>
                      ) : (
                        <DeleteProductDialog
                          itemId={item.id}
                          onDelete={handleDeleteProduct}
                          hasUnsavedChanges={hasUnsavedChanges(item.id)}
                          isDeleting={isSaving}
                          disabled={isCreating}
                        />
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>

        <div className="flex flex-wrap gap-4 items-center justify-between p-4">
          <ButtonGroup>
            <Button variant="ghost" className="border-y border-l">
              Hiển thị:
            </Button>
            <Select
              value={rowsPerPage.toString()}
              disabled={isCreating}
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

          <div className={cn(isCreating && "pointer-events-none opacity-50")}>
            <PaginationControl
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function DeleteProductDialog({
  itemId,
  onDelete,
  hasUnsavedChanges,
  isDeleting,
  disabled,
}: {
  itemId: string;
  onDelete: (itemId: string) => Promise<void>;
  hasUnsavedChanges: boolean;
  isDeleting: boolean;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);

  const handleTriggerClick = () => {
    if (disabled) {
      return;
    }
    if (hasUnsavedChanges) {
      toast.warning("Vui lòng lưu các thay đổi trước khi xóa sản phẩm!");
      return;
    }
    setOpen(true);
  };

  const handleDelete = async () => {
    await onDelete(itemId);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button
        size="icon"
        variant="ghost"
        disabled={isDeleting || disabled}
        onClick={handleTriggerClick}
      >
        <Trash2 className="text-destructive" />
      </Button>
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
            {isDeleting && <Spinner />}
            {isDeleting ? "Đang xóa..." : "Xóa sản phẩm"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
