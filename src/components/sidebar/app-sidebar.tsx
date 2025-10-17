"use client";

import * as React from "react";
import {
  IconBrain,
  IconChartBarPopular,
  IconFileText,
  IconHistory,
  IconLockOpen,
  IconMessageStar,
  IconUserCog,
} from "@tabler/icons-react";

// import { Sidebar, SidebarContent } from "@/components/ui/sidebar";
import { NavAIAssistant } from "./nav-ai-assistant";
import { NavUsersManager } from "./nav-users-manager";
import { NavDocsManager } from "./nav-docs-manager";
import { LandmarkIcon } from "lucide-react";
import { Sidebar, SidebarContent } from "../ui/sidebar";

const data = {
  usersManager: [
    {
      title: "Quản lý người dùng",
      url: "/quan-ly-du-an",
      icon: IconUserCog,
    },
    {
      title: "Quản lý cơ quan",
      url: "/quan-ly-co-quan",
      icon: LandmarkIcon as any,
    },
    {
      title: "Tác nhân và quyền hạn",
      url: "#",
      icon: IconLockOpen,
      subItems: [
        { title: "Quản lý tác nhân", url: "/quan-ly-tac-nhan" },
        { title: "Quản lý quyền hạn", url: "/quan-ly-quyen-han" },
      ]
    },
  ],

  docsManager: [
    {
      title: "Danh sách văn bản công khai",
      url: "/danh-sach-van-ban-cong-khai",
      icon: IconFileText,
    },
  ],

  aiassistant: [
    {
      name: "Thống kê sử dụng",
      url: "/thong-ke",
      icon: IconChartBarPopular,
    },
    {
      name: "Phản hồi của người dùng",
      url: "/phan-hoi",
      icon: IconMessageStar,
    },
    {
      name: "Cấu hình trợ lý ảo AI",
      url: "/cau-hinh-ai",
      icon: IconBrain,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props} side="left">
      <SidebarContent>
        <NavUsersManager items={data.usersManager} />
        <NavAIAssistant items={data.aiassistant} />
        <NavDocsManager items={data.docsManager} />
      </SidebarContent>
    </Sidebar>
  );
}
