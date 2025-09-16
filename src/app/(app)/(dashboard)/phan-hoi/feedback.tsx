"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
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
import { SingleDatePicker } from "@/components/ui/single-date-picker";
import { formatDateToYYYYMMDD } from "@/lib/utils";
import { useEffect, useMemo, useState } from "react";
import PaginationControl from "@/components/pagination-control";
import FeedbackDetailDialog from "./feedback-detail-dialog";
import { Feedback, feedbacks } from "./feedback-data";
import { format } from "date-fns";

export default function FeedbackPage() {
  const [timeRangeType, setTimeRangeType] = useState("7days");
  // Custom date range state
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  // pagination + selection state
  const PAGE_SIZE = 20;
  const [currentPage, setCurrentPage] = useState(1);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(
    null
  );

  // Update date range based on selected timeRangeType
  useEffect(() => {
    const today = new Date();

    switch (timeRangeType) {
      case "yesterday": {
        const yesterday = new Date(today);
        yesterday.setDate(today.getDate() - 1);
        setStartDate(yesterday);
        setEndDate(yesterday);
        break;
      }
      case "7days": {
        const sevenDaysAgo = new Date(today);
        sevenDaysAgo.setDate(today.getDate() - 6);
        setStartDate(sevenDaysAgo);
        setEndDate(today);
        break;
      }
      case "thismonth": {
        const firstDayThisMonth = new Date(
          today.getFullYear(),
          today.getMonth(),
          1
        );
        setStartDate(firstDayThisMonth);
        setEndDate(today);
        break;
      }
      case "lastmonth": {
        const firstDayLastMonth = new Date(
          today.getFullYear(),
          today.getMonth() - 1,
          1
        );
        const lastDayLastMonth = new Date(
          today.getFullYear(),
          today.getMonth(),
          0
        );
        setStartDate(firstDayLastMonth);
        setEndDate(lastDayLastMonth);
        break;
      }
      case "today": {
        setStartDate(today);
        setEndDate(today);
        break;
      }

      // default: {
      //   setStartDate(today);
      //   setEndDate(today);
      //   break;
      // }
    }
  }, [timeRangeType]);

  const handleTimeRangeTypeChange = (newValue: string) => {
    // If changing from 'yesterday' to 'custom', set date to today
    if (timeRangeType === "yesterday" && newValue === "custom") {
      const today = new Date();
      setStartDate(today);
      setEndDate(today);
    }

    setTimeRangeType(newValue);
  };

  // Calculate date range based on startDate and endDate
  const dateRange = useMemo(() => {
    const start = formatDateToYYYYMMDD(startDate);
    const end = formatDateToYYYYMMDD(endDate);
    return { start, end };
  }, [startDate, endDate]);

  // show all feedbacks (no date filtering), sorted by newest first
  const allFeedbacks = useMemo(() => {
    // return [...feedbacks].sort((a, b) =>
    //   b.createdAt.localeCompare(a.createdAt)
    // );
    return feedbacks;
  }, []);

  const totalItems = allFeedbacks.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, totalItems);
  const pagedData = allFeedbacks.slice(startIndex, endIndex);

  // clamp current page if it exceeds totalPages when list shrinks
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium line-clamp-1">
            Phản hồi của người dùng
          </h1>

          <div className="flex flex-1 flex-wrap items-center gap-1.5 justify-end">
            <Select
              value={timeRangeType}
              onValueChange={handleTimeRangeTypeChange}
            >
              <SelectTrigger className="min-w-[120px] border-[#00000026] !rounded-full font-medium">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yesterday">Hôm qua</SelectItem>
                <SelectItem value="today">Hôm nay</SelectItem>
                <SelectItem value="7days">7 ngày qua</SelectItem>
                <SelectItem value="thismonth">Tháng này</SelectItem>
                <SelectItem value="lastmonth">Tháng trước</SelectItem>
                <SelectItem value="custom">Tùy chọn</SelectItem>
              </SelectContent>
            </Select>
            {/* date pickers */}
            <div className="flex flex-wrap items-center gap-1.5">
              {!(timeRangeType === "today" || timeRangeType === "yesterday") ? (
                <>
                  <SingleDatePicker
                    className="date-picker-custom"
                    date={startDate}
                    placeholder="Từ"
                    onDateChange={(date) => {
                      if (date) {
                        setStartDate(date);
                        if (timeRangeType !== "custom") {
                          setTimeRangeType("custom");
                        }
                      }
                    }}
                  />
                  <SingleDatePicker
                    className="date-picker-custom"
                    date={endDate}
                    placeholder="Đến:"
                    onDateChange={(date) => {
                      if (date) {
                        setEndDate(date);
                        if (timeRangeType !== "custom") {
                          setTimeRangeType("custom");
                        }
                      }
                    }}
                  />
                </>
              ) : (
                <SingleDatePicker
                  className="date-picker-custom"
                  date={startDate}
                  placeholder="Ngày:"
                  onDateChange={(date) => {
                    if (date) {
                      setStartDate(date);
                      setEndDate(date);
                    }
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </SitebarHeader>
      {/* Table */}

      <Table>
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[60px] text-center">STT</TableHead>

            <TableHead>Họ tên</TableHead>
            <TableHead>Phòng ban</TableHead>
            <TableHead>Cơ quan</TableHead>
            <TableHead>Chức vụ</TableHead>
            <TableHead>Ngày tạo</TableHead>
            <TableHead>Nội dung phản hồi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pagedData.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-8">
                Không có phản hồi.
              </TableCell>
            </TableRow>
          ) : (
            pagedData.map((item, idx) => (
              <TableRow
                key={item.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => {
                  setSelectedFeedback(item);
                  setDetailOpen(true);
                }}
              >
                <TableCell className="font-medium text-center py-3">
                  {startIndex + idx + 1}
                </TableCell>
                <TableCell className="py-3">{item.user.ten}</TableCell>
                <TableCell className="py-3">{item.user.phong_ban}</TableCell>
                <TableCell className="py-3">{item.user.co_quan}</TableCell>
                <TableCell className="py-3">{item.user.chuc_vu || "—"}</TableCell>
                <TableCell className="py-3">{format(item.createdAt, "dd/MM/yyyy")}</TableCell>
                <TableCell className="whitespace-normal py-3">
                  <span className="line-clamp-2">{item.content}</span>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* pagination */}
      <div className="mt-4 flex justify-center p-6">
        <PaginationControl
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* detail dialog */}
      <FeedbackDetailDialog
        open={detailOpen}
        onOpenChange={setDetailOpen}
        feedback={
          selectedFeedback || {
            id: "",
            createdAt: formatDateToYYYYMMDD(new Date()),
            content: "",
            user: { ten: "", phong_ban: "", co_quan: "", chuc_vu: "" },
          }
        }
      />
    </>
  );
}
