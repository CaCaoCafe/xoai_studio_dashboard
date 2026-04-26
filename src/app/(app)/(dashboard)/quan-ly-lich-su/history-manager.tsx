"use client";

import { useMemo, useState } from "react";
import useSWR from "swr";
import { useDebounceValue } from "usehooks-ts";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import {
  CHAT_INTEREST_STATUS_VALUES,
  getChatHistoryList,
  getChatInterestStatusBadgeClass,
  getChatInterestStatusLabel,
  type ChatInterestStatus,
} from "@/lib/data/lich-su-chat";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import PaginationControl from "@/components/pagination-control";
import { cn } from "@/lib/utils";
import { getErrorMessage } from "@/lib/error-message";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface HistoryManagerProps {
  initialPage: number;
  initialKeyword: string;
  initialInterestStatus: ChatInterestStatus | "all";
}

const PAGE_SIZE = 10;

export default function HistoryManager({
  initialPage,
  initialKeyword,
  initialInterestStatus,
}: HistoryManagerProps) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [keyword, setKeyword] = useState(initialKeyword);
  const [interestStatus, setInterestStatus] = useState<
    ChatInterestStatus | "all"
  >(initialInterestStatus);
  const [debouncedKeyword] = useDebounceValue(keyword, 300);

  const { data, error, isLoading } = useSWR(
    ["chat-history", currentPage, PAGE_SIZE, debouncedKeyword, interestStatus],
    ([, page, size, searchKeyword, status]) =>
      getChatHistoryList(page, size, {
        keyword: searchKeyword || undefined,
        status,
      }),
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  const totalItems = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const startIndex = (currentPage - 1) * PAGE_SIZE;

  const updateUrl = (
    page: number,
    searchValue: string,
    statusValue: ChatInterestStatus | "all"
  ) => {
    const params = new URLSearchParams();
    if (page > 1) params.set("page", String(page));
    if (searchValue.trim().length > 0) params.set("keyword", searchValue.trim());
    if (statusValue !== "all") params.set("status", statusValue);

    const queryString = params.toString();
    router.replace(
      queryString ? `/quan-ly-lich-su?${queryString}` : "/quan-ly-lich-su",
      { scroll: false }
    );
  };

  const statusOptions = useMemo(
    () => [
      { value: "all", label: "Tất cả trạng thái" },
      ...CHAT_INTEREST_STATUS_VALUES.map((value) => ({
        value,
        label: getChatInterestStatusLabel(value),
      })),
    ],
    []
  );

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    updateUrl(newPage, keyword, interestStatus);
  };

  const handleSearchChange = (value: string) => {
    setKeyword(value);
    setCurrentPage(1);
    updateUrl(1, value, interestStatus);
  };

  const handleStatusChange = (value: string) => {
    const nextValue =
      value === "all" || CHAT_INTEREST_STATUS_VALUES.includes(value as ChatInterestStatus)
        ? (value as ChatInterestStatus | "all")
        : "all";
    setInterestStatus(nextValue);
    setCurrentPage(1);
    updateUrl(1, keyword, nextValue);
  };

  return (
    <div className="flex flex-1 flex-col rounded-t-xl bg-background">
      <div className="border-b px-4 py-3 md:px-5.5">
        <div className="flex w-full flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          <h1 className="text-xl font-medium">Quản lý lịch sử chat</h1>
          <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
            <Input
              placeholder="Tìm theo tên khách hàng, tên fanpage"
              value={keyword}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full sm:w-[360px]"
            />
            <Select value={interestStatus} onValueChange={handleStatusChange}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Trạng thái quan tâm" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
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
            <TableHead className="w-[72px] text-center">STT</TableHead>
            <TableHead>Khách hàng</TableHead>
            <TableHead>Trạng thái quan tâm</TableHead>
            <TableHead>Tóm tắt</TableHead>
            <TableHead>Thời điểm tin nhắn cuối</TableHead>
            <TableHead className="pr-6 text-center">Số tin nhắn</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && (
            <TableRow>
              <TableCell
                colSpan={6}
                className="hover:bg-background py-6 text-center text-muted-foreground"
              >
                <div className="flex w-full items-center justify-center gap-2">
                  <Spinner />
                  Đang tải dữ liệu...
                </div>
              </TableCell>
            </TableRow>
          )}

          {error && (
            <TableRow>
              <TableCell
                colSpan={6}
                className="hover:bg-background py-6 text-center text-red-500"
              >
                {getErrorMessage(
                  (error as any)?.response?.data?.detail ||
                    "Không thể tải danh sách lịch sử chat."
                )}
              </TableCell>
            </TableRow>
          )}

          {!isLoading && !error && (data?.items?.length ?? 0) === 0 && (
            <TableRow>
              <TableCell colSpan={6} className="hover:bg-background py-6 text-center">
                Không có cuộc hội thoại phù hợp.
              </TableCell>
            </TableRow>
          )}

          {!isLoading &&
            !error &&
            data?.items?.map((conversation, index) => (
              <TableRow
                key={conversation.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => router.push(`/quan-ly-lich-su/${conversation.id}`)}
              >
                <TableCell className="text-center">{startIndex + index + 1}</TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <span className="font-medium">{conversation.ten_khach_hang}</span>
                    <span className="text-sm text-muted-foreground">
                      {conversation.ten_kenh || "-"}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    className={cn(
                      "font-medium",
                      getChatInterestStatusBadgeClass(conversation.trang_thai_quan_tam)
                    )}
                  >
                    {getChatInterestStatusLabel(conversation.trang_thai_quan_tam)}
                  </Badge>
                </TableCell>
                <TableCell className="max-w-[420px] whitespace-pre-wrap">
                  {conversation.tom_tat_hoi_thoai}
                </TableCell>
                <TableCell>
                  {format(new Date(conversation.thoi_diem_tin_nhan_cuoi), "dd/MM/yyyy HH:mm")}
                </TableCell>
                <TableCell className="pr-6 text-center">
                  {conversation.tong_so_tin_nhan}
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>

      <div className="flex justify-end px-5.5 py-6">
        {totalPages > 1 && (
          <PaginationControl
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
}
