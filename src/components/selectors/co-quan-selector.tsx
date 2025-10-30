"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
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
import { getAllAgencies, type CoQuan } from "@/lib/data/co-quan";

interface CoQuanSelectorProps {
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  className?: string;
  disabled?: boolean;
  triggerClassName?: string;
}

export function CoQuanSelector({
  value,
  onValueChange,
  placeholder = "Chọn cơ quan...",
  searchPlaceholder = "Tìm kiếm cơ quan...",
  emptyText = "Không tìm thấy cơ quan.",
  className,
  disabled = false,
  triggerClassName,
}: CoQuanSelectorProps) {
  const [open, setOpen] = React.useState(false);
  const [agencies, setAgencies] = React.useState<CoQuan[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");

  // Debounce search
  const debounceTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const fetchAgencies = React.useCallback(async (search?: string) => {
    try {
      setLoading(true);
      const response = await getAllAgencies(search);
      setAgencies(response.items);
    } catch (error) {
      console.error("Error fetching agencies:", error);
      setAgencies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load initial data once on mount
  React.useEffect(() => {
    fetchAgencies();
  }, [fetchAgencies]);

  // Reset search query when value is cleared/reset (but don't reload data on mount)
  const isInitialMount = React.useRef(true);
  React.useEffect(() => {
    // Skip the first render (initial mount)
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    
    if (!value) {
      setSearchQuery("");
      // Reload agencies when cleared
      fetchAgencies("");
    }
  }, [value, fetchAgencies]);

  // Handle search with debounce
  const handleSearch = React.useCallback(
    (search: string) => {
      setSearchQuery(search);

      // Clear previous timeout
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }

      // Set new timeout
      debounceTimeoutRef.current = setTimeout(() => {
        fetchAgencies(search);
      }, 500); // 500ms debounce delay
    },
    [fetchAgencies]
  );

  // Cleanup timeout on unmount
  React.useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  const selectedAgency = agencies.find((agency) => agency.id === value);

  return (
    <Popover open={open} onOpenChange={setOpen} modal={true}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn("w-full justify-between whitespace-normal", triggerClassName)}
          disabled={disabled}
        >
          <span className="line-clamp-1 break-all">
            {selectedAgency ? selectedAgency.ten_co_quan : placeholder}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className={cn("w-auto min-w-[300px] p-0", className)} align="end">
        <Command shouldFilter={false}>
          <CommandInput
            placeholder={searchPlaceholder}
            value={searchQuery}
            onValueChange={handleSearch}
          />
          <CommandList>
            {loading ? (
              <div className="py-6 text-center text-sm">Đang tải...</div>
            ) : (
              <>
                <CommandEmpty>{emptyText}</CommandEmpty>
                <CommandGroup>
                  {agencies.map((agency) => (
                    <CommandItem
                      key={agency.id}
                      value={agency.id}
                      onSelect={() => {
                        onValueChange?.(agency.id);
                        setOpen(false);
                      }}
                      
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          value === agency.id ? "opacity-100" : "opacity-0"
                        )}
                      />
                      <div className="flex flex-col">
                        <span className="font-medium">{agency.ten_co_quan}</span>
                        {agency.ma_co_quan && (
                          <span className="text-xs text-muted-foreground">
                            {agency.ma_co_quan}
                          </span>
                        )}
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
