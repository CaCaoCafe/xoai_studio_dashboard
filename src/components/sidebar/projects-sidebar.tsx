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
import { PencilLine } from "lucide-react";
import { ButtonGroup } from "../ui/button-group";
import { Button } from "../ui/button";
import { toast } from "sonner";

const data = [
  {
    title: "Quản lý Hồ sơ pháp lý",
    url: "/quan-ly-ho-so-phap-ly",
  },
  {
    title: "Quản lý hành chính BCH",
    url: "/quan-ly-hanh-chinh-bch",
  },
  {
    title: "Quản lý Hình ảnh dự án",
    url: "/quan-ly-hinh-anh-du-an",
  },
  {
    title: "Quản lý Hồ sơ thiết kế",
    url: "/quan-ly-ho-so-thiet-ke",
  },
];

export function ProjectSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const projectId = pathname.split("/")[3];

  return (
    <Sidebar collapsible="offcanvas" {...props} side="left">
      <SidebarHeader>
        <ButtonGroup className="w-full justify-between">
          <Button
            variant="ghost"
            size="lg"
            className="px-0 pl-2 font-semibold text-[22px] leading-[1.8rem] line-clamp-2 whitespace-normal! shrink! text-start h-auto"
          >
            P001. Lan_Anh-TD HCM
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            onClick={() => toast.info("test!")}
          >
            <PencilLine className="size-5" />
          </Button>
        </ButtonGroup>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="flex flex-col gap-2">
            <SidebarMenu>
              {data.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    asChild
                    className={cn(
                      pathname.includes(item.url) &&
                        "bg-sidebar-accent font-medium"
                    )}
                  >
                    <a href={`/quan-ly-du-an/du-an/${projectId}${item.url}`}>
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
