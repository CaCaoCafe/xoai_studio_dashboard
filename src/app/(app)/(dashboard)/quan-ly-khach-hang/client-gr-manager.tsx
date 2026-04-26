"use client";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  CalendarArrowDown,
  CalendarArrowUp,
  CalendarRange,
  ChevronDown,
  PencilLineIcon,
  SearchIcon,
  Trash2Icon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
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
  CreateClientGrDialog,
  DeleteClientGrDialog,
  EditClientGrDialog,
} from "./client-gr-dialog";
import { useRouter } from "@bprogress/next";
import useSWR from "swr";
import { getClientGroupList } from "@/lib/data/client-group";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/lib/error-message";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useDebounceValue } from "usehooks-ts";
import { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { vi } from "date-fns/locale";
import { TZDate } from "@date-fns/tz";

interface ClientGrManagerProps {
  page: number;
}

export default function ClientGrManager({ page }: ClientGrManagerProps) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(page);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch] = useDebounceValue(searchQuery, 500);
  const [createdRange, setCreatedRange] = useState<DateRange | undefined>();
  const [updatedRange, setUpdatedRange] = useState<DateRange | undefined>();
  const [sortBy, setSortBy] = useState<"created_at" | "updated_at">("created_at");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Reset to page 1 when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, createdRange, updatedRange, sortBy, sortOrder]);

  const { data, error, isLoading } = useSWR(
    [
      "client-groups",
      currentPage,
      rowsPerPage,
      debouncedSearch,
      createdRange?.from,
      createdRange?.to,
      updatedRange?.from,
      updatedRange?.to,
      sortBy,
      sortOrder,
    ],
    ([, page, size, q]) =>
      getClientGroupList(page, size, {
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

  // Handle rows per page change
  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1); // Reset to first page when changing rows per page
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    router.push(`/quan-ly-khach-hang?trang=${newPage}`);
  };

  const renderTableBody = () => {
    if (isLoading) {
      return (
        <TableRow className="hover:bg-background">
          <TableCell
            colSpan={5}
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
            colSpan={5}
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
            colSpan={5}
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

    return data?.items?.map((group, idx) => {
      const rowIndex = startIndex + idx + 1;
      return (
        <TableRow
          key={group.id}
          className="hover:cursor-pointer"
          onClick={() => {
            router.push(`/quan-ly-khach-hang/nhom-kh/${group.id}`);
          }}
        >
          <TableCell className="text-center">{rowIndex}</TableCell>
          <TableCell>{group.client_group_name}</TableCell>
          <TableCell>
            {format(
              new TZDate(group.created_at + "Z", "Asia/Ho_Chi_Minh"),
              "HH:mm dd/MM/yyyy"
            )}
          </TableCell>
          <TableCell>
            {format(
              new TZDate(group.updated_at + "Z", "Asia/Ho_Chi_Minh"),
              "HH:mm dd/MM/yyyy"
            )}
          </TableCell>
          <TableCell
            className="flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <ButtonGroup>
              <EditClientGrDialog
                clientGr={group}
                trigger={
                  <Button size="icon-sm" variant="ghost">
                    <PencilLineIcon />
                  </Button>
                }
              />
              <DeleteClientGrDialog
                id={group.id}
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
    <div className="flex flex-col py-4 md:ml-4 mb-4 md:rounded-xl bg-background flex-1">
      <div className="px-4 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-[22px]">Quản lý nhóm khách hàng Zalo</h1>
        <CreateClientGrDialog />
      </div>

      <div className="p-4 flex flex-col md:flex-row md:items-center gap-2 w-full">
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
                Cập nhật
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
                <Button variant="outline" className="h-9" size="sm">
                  Ngày cập nhật
                </Button>
                <Button size="icon-sm" variant="outline" className="h-9">
                  <ChevronDown />
                </Button>
              </ButtonGroup>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-0">
              <DropdownMenuItem
                onClick={() => {
                  setSortBy("updated_at");
                  setSortOrder("desc");
                }}
              >
                <CalendarArrowDown />
                Mới nhất
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setSortBy("updated_at");
                  setSortOrder("asc");
                }}
              >
                <CalendarArrowUp />
                Cập nhật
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

        <InputGroup className="w-full md:w-auto lg:w-[360px] shadow">
          <InputGroupInput
            placeholder="Tìm kiếm nhóm Zalo"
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
            <TableHead>Nhóm khách hàng Zalo</TableHead>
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
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}
