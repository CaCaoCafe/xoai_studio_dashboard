"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { vi } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function DatePicker({
  className,
  placeholder,
  value,
  onChange,
  displayFormat = "dd/MM/yyyy",
}: {
  className?: string
  placeholder?: string
  value?: Date
  onChange?: (date: Date | undefined) => void
  displayFormat?: string
}) {
  const [date, setDate] = React.useState<Date | undefined>(undefined);

  const current = value ?? date;

  const handleSelect = (d?: Date) => {
    if (onChange) onChange(d);
    else setDate(d);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!current}
          className={cn(
            "data-[empty=true]:text-muted-foreground w-[280px] justify-between text-left font-normal",
            className
          )}
        >
          {current ? (
            format(current, displayFormat)
          ) : (
            <span>{placeholder || "Pick a date"}</span>
          )}
          <CalendarIcon />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <Calendar mode="single" selected={current} onSelect={handleSelect} locale={vi}/>
      </PopoverContent>
    </Popover>
  );
}
