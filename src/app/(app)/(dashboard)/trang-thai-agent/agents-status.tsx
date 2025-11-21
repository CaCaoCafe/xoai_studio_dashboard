"use client";

import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  CircleCheckIcon,
  CirclePauseIcon,
  CircleXIcon,
  LayoutGridIcon,
  TextAlignJustifyIcon,
} from "lucide-react";

export default function AgentsStatusPage() {
  return (
    <div className="p-4 md:ml-4 md:rounded-xl bg-background flex-1">
      <div className="flex items-center gap-2 justify-between">
        <h1 className="text-[22px]">Trạng thái của Agent</h1>
        <ToggleGroup
          type="single"
          defaultValue="grid"
          className="ring-1 ring-accent-foreground/25"
        >
          <ToggleGroupItem
            value="list"
            className="px-6 data-[state=on]:bg-[#FFB97A]"
          >
            <TextAlignJustifyIcon className="size-5!" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="grid"
            className="px-6 data-[state=on]:bg-[#FFB97A]"
          >
            <LayoutGridIcon className="size-5!" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="flex flex-wrap mt-4 gap-4">
        <Badge variant="secondary" className="text-sm! bg-transparent p-0">
          <CircleCheckIcon className="text-green-500  size-5!" />
          Đang hoạt động
        </Badge>

        <Badge variant="secondary" className="text-sm! bg-transparent p-0">
          <CirclePauseIcon className="text-yellow-500  size-5!" />
          Đang tạm dừng
        </Badge>

        <Badge variant="secondary" className="text-sm! bg-transparent p-0">
          <CircleXIcon className="text-red-500  size-5!" />
          Gặp sự cố
        </Badge>
      </div>

      {/* agent status list or grid here */}
      <div className="mt-4">

      </div>
    </div>
  );
}
