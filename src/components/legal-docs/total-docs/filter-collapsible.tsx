import React from "react";
import { Button } from "../../ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

interface FilterCollapsibleProps {
  title: string;
  items: string[] | React.ReactNode[];
}

export default function FilterCollapsible({ title, items }: FilterCollapsibleProps) {
  const isStringArray = items.length > 0 && typeof items[0] === "string";

  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger asChild>
        <Button
          className={cn(
            "px-4! text-[#792806] hover:text-[#792806] text-sm font-semibold w-full justify-between cursor-pointer bg-transparent hover:bg-transparent",
            "data-[state=open]:[&_svg]:rotate-180"
          )}
          variant="ghost"
        >
          {title}
          <ArrowDropDownIcon className="size-5!" />
        </Button>
      </CollapsibleTrigger>

      {items.map((item, index) => (
        <CollapsibleContent
          key={isStringArray ? item as string : index}
          className="py2 px-4 rounded-full hover:bg-[#FCD5C5] min-h-9 cursor-pointer flex items-center text-sm"
        >
          {item}
        </CollapsibleContent>
      ))}
    </Collapsible>
  );
}
