"use client";

import * as React from "react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Calendar as CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { cn } from "@/lib/utils";

export interface SingleDatePickerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  date?: Date;
  onDateChange?: (date: Date | undefined) => void;
  placeholder?: string;
  showIcon?: boolean;
  disabled?: boolean;
}

export function SingleDatePicker({
  className,
  date,
  onDateChange,
  placeholder = "Chọn ngày",
  showIcon = false,
  disabled = false,
  ...props
}: SingleDatePickerProps) {
  const [open, setOpen] = React.useState(false);

  // Don't allow opening the popover if disabled
  const handleOpenChange = (isOpen: boolean) => {
    if (!disabled) {
      setOpen(isOpen);
    }
  };

  const handleSelect = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      if (onDateChange) {
        onDateChange(selectedDate);
      }
      setOpen(false);
    }
  };

  return (
    <div className={cn("grid gap-2", className)} {...props}>
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <Button
            variant={"outline"}
            className={cn(
              "w-full justify-start text-left font-normal !border !border-[#00000026] !px-2 !md:!px-2.5 !text-sm rounded-full",
              !date && "text-muted-foreground",
              disabled && "disabled:opacity-100"
            )}
            disabled={disabled}
          >
            {showIcon && <CalendarIcon className="mr-2 h-4 w-4" />}
            {date ? (
              <div className="flex items-center gap-0.5 md:gap-1">
                {placeholder && (
                  <span className="text-[#999999] font-medium">
                    {placeholder}
                  </span>
                )}
                <span className="font-medium">
                  {format(date, "dd/MM/yyyy", { locale: vi })}
                </span>
              </div>
            ) : (
              <span>{placeholder}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 bg-white" align="start">
          <Calendar
            initialFocus
            mode="single"
            defaultMonth={date || new Date()}
            selected={date}
            onSelect={handleSelect}
            locale={vi}
            classNames={{
              caption_label: "text-sm font-medium",
              nav_button:
                "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
              table: "w-full border-collapse space-y-1",
              head_row: "flex",
              head_cell:
                "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
              row: "flex w-full mt-2",
              cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected])]:bg-[#f1f5f9] first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
              day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100",
              day_selected:
                "bg-[#007bff] text-white hover:bg-[#007bff] hover:text-white focus:bg-[#007bff] focus:text-white rounded-md",
              day_outside: "text-muted-foreground opacity-50",
              day_disabled: "text-muted-foreground opacity-50",
              day_hidden: "invisible",
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
