"use client";

import { Icons } from "@/components/icons";
import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { MoveLeft } from "lucide-react";

export default function NewDocument() {
  const { toggleRightSidebar } = useSidebar();

  return (
    <>
      <SitebarHeader showTrigger={false}>
        <div className="grid grid-cols-1 gap-3 w-full">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <Button variant="ghost" size="icon" asChild>
                <a href=".">
                  <MoveLeft className="size-5" />
                </a>
              </Button>
              <h1 className="text-xl font-medium line-clamp-1">
                Tạo văn bản mới
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button variant="outline" className="border-[#0000003B]" asChild>
                <a href=".">Hủy bỏ</a>
              </Button>
              <Button>Tạo văn bản</Button>

              <Button
                size="icon"
                variant="outline"
                className="border-[#0000003B] shadow-sm [&_svg]:size-5!"
                onClick={() => toggleRightSidebar()}
              >
                <Icons.ai />
              </Button>
            </div>
          </div>
        </div>
      </SitebarHeader>
    </>
  );
}
