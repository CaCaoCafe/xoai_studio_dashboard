"use client";

import { Button } from "@/components/ui/button";
import {
  ArrowDownAz,
  ArrowDownZA,
  CalendarArrowDown,
  CalendarArrowUp,
  CalendarRange,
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
  DropdownMenuSeparator,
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
  CreateShipToDialog,
  EditShipToDialog,
  DeleteShipToDialog,
} from "./ship-to-dialogs";
import { ImportDialog } from "@/components/import-dialog";
import { toast } from "sonner";
import useSWR from "swr";
import {
  getGroupShipToList,
  ImportGroupShipTosFromExcel,
} from "@/lib/data/group-ship-tos";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/lib/error-message";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import { useDebounceValue } from "usehooks-ts";
import { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { vi } from "date-fns/locale";
import { TZDate } from "@date-fns/tz";
import { format } from "date-fns";
import { useRouter } from "@bprogress/next";

interface ShipToTabProps {
  clientGroupId: string;
  searchQuery?: string;
}

export default function ShipToTab({
  clientGroupId,
  searchQuery = "",
}: ShipToTabProps) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [debouncedSearch] = useDebounceValue(searchQuery, 500);
  const [createdRange, setCreatedRange] = useState<DateRange | undefined>();
  const [updatedRange, setUpdatedRange] = useState<DateRange | undefined>();
  const [sortBy, setSortBy] = useState<"created_at" | "updated_at" | "ship_to_address">("created_at");
  const [sortShipTos, setSortShipTos] = useState<"asc" | "desc">("desc");

  // Reset to page 1 when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, createdRange, updatedRange, sortBy, sortShipTos]);

  const { data, error, isLoading, mutate } = useSWR(
    [
      "group-ship-tos",
      clientGroupId,
      currentPage,
      rowsPerPage,
      debouncedSearch,
      createdRange?.from,
      createdRange?.to,
      updatedRange?.from,
      updatedRange?.to,
      sortBy,
      sortShipTos,
    ],
    ([, groupId, page, size, q]) =>
      getGroupShipToList(groupId, page, size, {
        q: q || undefined,
        created_at_from:
          createdRange?.from && createdRange?.to
            ? format(createdRange.from, "yyyy-MM-dd")
            : undefined,
        created_at_to: createdRange?.from
          ? format(createdRange.to ?? createdRange.from, "yyyy-MM-dd")
          : undefined,
        updated_at_from:
          updatedRange?.from && updatedRange?.to
            ? format(updatedRange.from, "yyyy-MM-dd")
            : undefined,
        updated_at_to: updatedRange?.from
          ? format(updatedRange.to ?? updatedRange.from, "yyyy-MM-dd")
          : undefined,
        sort_by: sortBy,
        sort_ship_tos: sortShipTos,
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

  const renderTableBody = () => {
    if (isLoading) {
      return (
        <TableRow className="hover:bg-background">
          <TableCell
            colSpan={9}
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
            colSpan={9}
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
            colSpan={9}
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

    return data?.items?.map((shipTo, idx) => {
      const rowIndex = startIndex + idx + 1;
      return (
        <TableRow
          key={shipTo.id}
          className="hover:cursor-pointer"
          onClick={() => {
            router.push(
              `/quan-ly-khach-hang/nhom-kh/${clientGroupId}/ship-to/${shipTo.id}`
            );
          }}
        >
          <TableCell className="text-center">{rowIndex}</TableCell>
          <TableCell className="whitespace-normal!">
            {shipTo.ship_to_sap_name}
          </TableCell>
          <TableCell className="whitespace-normal!">
            {shipTo.ship_to_address || "-"}
          </TableCell>
          <TableCell>{shipTo.ship_to_sap_id}</TableCell>
          <TableCell className="whitespace-normal!">
            {shipTo.dictionaries || "-"}
          </TableCell>
          <TableCell className="whitespace-normal!">
            {(() => {
              const hasHours =
                shipTo.delivery_start_hour !== null &&
                shipTo.delivery_start_hour !== undefined &&
                shipTo.delivery_end_hour !== null &&
                shipTo.delivery_end_hour !== undefined;
              const hasDays =
                shipTo.delivery_days && shipTo.delivery_days.length > 0;

              if (!hasHours && !hasDays) return "-";

              const dayMap: Record<number, string> = {
                2: "T2",
                3: "T3",
                4: "T4",
                5: "T5",
                6: "T6",
                7: "T7",
                1: "CN",
              };

              const hoursText = hasHours
                ? `${shipTo.delivery_start_hour} giờ - ${shipTo.delivery_end_hour} giờ`
                : "";

              // Check if all weekdays (2-7) are present
              const allWeekdays = [2, 3, 4, 5, 6, 7];
              const hasAllWeekdays =
                hasDays &&
                allWeekdays.every((day) =>
                  shipTo.delivery_days!.includes(day)
                ) &&
                shipTo.delivery_days!.length === 6;

              const daysText = hasDays
                ? hasAllWeekdays
                  ? "Hàng ngày"
                  : shipTo
                      .delivery_days!.map((day) => dayMap[day] || "")
                      .filter(Boolean)
                      .join(", ")
                : "";

              return (
                <div className="flex flex-col">
                  {hoursText && <div>{hoursText}</div>}
                  {daysText && <div>{daysText}</div>}
                </div>
              );
            })()}
          </TableCell>
          <TableCell className="whitespace-normal!">
            {format(
              new TZDate(shipTo.created_at + "Z", "Asia/Ho_Chi_Minh"),
              "HH:mm dd/MM/yyyy"
            )}
          </TableCell>
          <TableCell className="whitespace-normal!">
            {format(
              new TZDate(shipTo.updated_at + "Z", "Asia/Ho_Chi_Minh"),
              "HH:mm dd/MM/yyyy"
            )}
          </TableCell>
          <TableCell onClick={(e) => e.stopPropagation()}>
            <ButtonGroup className="justify-self-center">
              <EditShipToDialog
                shipTo={shipTo}
                trigger={
                  <Button size="icon-sm" variant="ghost">
                    <PencilLineIcon />
                  </Button>
                }
              />
              <DeleteShipToDialog
                id={shipTo.id}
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
        <div className="flex flex-wrap items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <ButtonGroup>
                <Button variant="outline" size="sm">
                  Lọc địa chỉ Ship-to
                </Button>
                <Button size="icon-sm" variant="outline">
                  <ChevronDown />
                </Button>
              </ButtonGroup>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[120px]">
              <DropdownMenuItem
                onClick={() => {
                  setSortBy("ship_to_address");
                  setSortShipTos("asc");
                }}
              >
                <ArrowDownAz />
                Từ A-Z
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setSortBy("ship_to_address");
                  setSortShipTos("desc");
                }}
              >
                <ArrowDownZA />
                Từ Z-A
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <ButtonGroup>
                <Button variant="outline" size="sm">
                  Ngày tạo
                </Button>
                <Button size="icon-sm" variant="outline">
                  <ChevronDown />
                </Button>
              </ButtonGroup>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-0">
              <DropdownMenuItem
                onClick={() => {
                  setSortBy("created_at");
                  setSortShipTos("desc");
                }}
              >
                <CalendarArrowDown />
                Mới nhất
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setSortBy("created_at");
                  setSortShipTos("asc");
                }}
              >
                <CalendarArrowUp />
                Cũ nhất
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                <CalendarRange />
                Từ - đến
              </DropdownMenuItem>
              <div
                className="px-2 pb-2"
                onClick={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
              >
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
                <Button variant="outline" size="sm">
                  Ngày cập nhật
                </Button>
                <Button size="icon-sm" variant="outline">
                  <ChevronDown />
                </Button>
              </ButtonGroup>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-0">
              <DropdownMenuItem
                onClick={() => {
                  setSortBy("updated_at");
                  setSortShipTos("desc");
                }}
              >
                <CalendarArrowDown />
                Mới nhất
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setSortBy("updated_at");
                  setSortShipTos("asc");
                }}
              >
                <CalendarArrowUp />
                Cũ nhất
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                <CalendarRange />
                Từ - đến
              </DropdownMenuItem>
              <div
                className="px-2 pb-2"
                onClick={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
              >
                <Calendar
                  mode="range"
                  numberOfMonths={1}
                  selected={updatedRange}
                  onSelect={setUpdatedRange}
                  locale={vi}
                />
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ImportDialog
            title="Nhập tệp tin Ship-to"
            trigger={
              <Button
                className="text-primary border-[#0000003B]"
                variant="outline"
                size="sm"
              >
                <ImportIcon />
                Nhập tệp tin Ship-to
              </Button>
            }
            onSubmit={async (file) => {
              const toastId = toast.loading("Đang tải lên tệp tin...");
              try {
                const res = await ImportGroupShipTosFromExcel({
                  client_group_id: clientGroupId,
                  file,
                });

                toast.success(
                  `Tải lên thành công ${res.total_imported} ship-to!`,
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
          <CreateShipToDialog
            clientGroupId={clientGroupId}
            trigger={
              <Button className="bg-[#B54F2C]" size="sm">
                <Plus />
                Tạo Ship-to
              </Button>
            }
          />
        </div>
      </div>
      {/* Ship-to Table */}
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
            <TableHead className="min-w-[200px] lg:w-[17%]">
              Tên Ship-to
            </TableHead>
            <TableHead className="min-w-[300px] lg:w-[30%]">
              Địa chỉ Ship-to
            </TableHead>
            <TableHead className="min-w-[150px]">Ship-to SAP ID</TableHead>
            <TableHead className="min-w-[200px]">Tên gọi khác</TableHead>
            <TableHead className="min-w-[200px]">
              Lịch trình giao hàng
            </TableHead>
            <TableHead>Ngày tạo</TableHead>
            <TableHead>Ngày cập nhật</TableHead>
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
