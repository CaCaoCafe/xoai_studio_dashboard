"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { SingleDatePicker } from "@/components/ui/single-date-picker";
import { differenceInDays, format } from "date-fns";
import { useEffect, useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import AiAssistant from "@/components/legal-docs/ai-assistant";
import { UsageChart } from "./usage-chart";

export default function ReportPage() {
  const [timeRangeType, setTimeRangeType] = useState("7days");
  // Custom date range state
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  // console.log(timeRangeType);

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
  // console.log(dateRange);

  return (
    <section className="flex-1 flex flex-row justify-between">
      <div className="flex flex-1 flex-col">
        <SitebarHeader>
          <div className="flex w-full items-center justify-between">
            <h1 className="text-xl font-medium line-clamp-1">
              Thống kê báo cáo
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
                {!(
                  timeRangeType === "today" || timeRangeType === "yesterday"
                ) ? (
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

        <div className="overflow-auto h-full">
          <UsageChart />
        </div>
      </div>

      <div className="hidden lg:block w-[400px] px-6 py-4">
        <AiAssistant className="!h-full" />
      </div>
    </section>
  );
}

function formatDateToYYYYMMDD(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

function calculateCustomDays(startDate: Date, endDate: Date): number {
  return differenceInDays(endDate, startDate) + 1;
}
