"use client";

import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "../ui/sidebar";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ButtonGroup } from "../ui/button-group";
import { Button } from "../ui/button";
import { offices_data } from "@/app/(app)/(dashboard)/quan-ly-van-phong/route";

export function OfficesSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="offcanvas" {...props} side="left">
      <SidebarHeader>
        <ButtonGroup className="w-full justify-between">
          <Button
            variant="ghost"
            size="lg"
            className="px-0 pl-2 font-semibold text-[22px] leading-[1.8rem] line-clamp-2 whitespace-normal! shrink! text-start h-auto"
          >
            Quản lý văn phòng
          </Button>
          {/* <Button
            variant="ghost"
            size="icon-lg"
            onClick={() => toast.info("test!")}
          >
            <PencilLine className="size-5" />
          </Button> */}
        </ButtonGroup>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="flex flex-col gap-2">
            <SidebarMenu>
              {offices_data.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    asChild
                    className={cn(
                      pathname.includes(item.id) &&
                        "bg-sidebar-accent font-medium"
                    )}
                  >
                    <a href={`/quan-ly-van-phong/van-phong/${item.id}`}>
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
