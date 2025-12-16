"use client";

import * as React from "react";
import { BotIcon, BugIcon, HistoryIcon } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const data = [
  {
    title: "Nhật ký làm việc của Agent",
    url: "/theo-doi-agent/nhat-ky-lam-viec",
    icon: HistoryIcon,
  },
  {
    title: "Thống kê lỗi",
    url: "/theo-doi-agent/thong-ke-loi",
    icon: BugIcon,
  },
  {
    title: "Trạng thái của Agent",
    url: "/theo-doi-agent/trang-thai-agent",
    icon: BotIcon,
  }
];

export function AgentMonitorSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  return (
    <Sidebar collapsible="offcanvas" {...props} side="left">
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
                      pathname.startsWith(item.url) && "bg-sidebar-accent"
                    )}
                  >
                    <a href={item.url}>
                      {item.icon && <item.icon />}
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
