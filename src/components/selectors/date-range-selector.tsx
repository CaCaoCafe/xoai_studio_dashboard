"use client";

import * as React from "react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DateRangePickerProps {
  value?: DateRange;
  onValueChange?: (range: DateRange | undefined) => void;
  label?: string;
  placeholder?: string;
  className?: string;
}

export function DateRangePicker({
  value,
  onValueChange,
  label = "Ngày:",
  placeholder = "Chọn khoảng thời gian",
  className,
}: DateRangePickerProps) {
  const [date, setDate] = React.useState<DateRange | undefined>(value);

  React.useEffect(() => {
    setDate(value);
  }, [value]);

  const handleSelect = (range: DateRange | undefined) => {
    setDate(range);
    onValueChange?.(range);
  };

  const formatDateRange = () => {
    if (!date?.from) {
      return placeholder;
    }

    if (date.to) {
      return `${format(date.from, "dd/MM/yyyy")} - ${format(
        date.to,
        "dd/MM/yyyy"
      )}`;
    }

    return format(date.from, "dd/MM/yyyy");
  };

  return (
    <Popover>
      <ButtonGroup className={className}>
        <Button variant="outline" size="sm">
          {label}
        </Button>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className={cn(
              "justify-start text-left font-normal"
              // !date && "text-muted-foreground"
            )}
          >
            {/* <CalendarIcon className="mr-2 h-4 w-4" /> */}
            {formatDateRange()}
            <ChevronDown />
          </Button>
        </PopoverTrigger>
      </ButtonGroup>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          autoFocus
          mode="range"
          defaultMonth={date?.from}
          selected={date}
          onSelect={handleSelect}
          numberOfMonths={2}
          locale={vi}
        />
      </PopoverContent>
    </Popover>
  );
}
