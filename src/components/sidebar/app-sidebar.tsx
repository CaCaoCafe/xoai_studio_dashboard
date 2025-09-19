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

import { Sidebar, SidebarContent } from "@/components/ui/sidebar";
import { NavAIAssistant } from "./nav-ai-assistant";
import { NavUsersManager } from "./nav-users-manager";
import { NavDocsManager } from "./nav-docs-manager";

const data = {
  usersManager: [
    {
      title: "Quản lý người dùng",
      url: "/quan-ly-nguoi-dung",
      icon: IconUserCog,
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
      name: "Lịch sử hội thoại",
      url: "/lich-su-hoi-thoai",
      icon: IconHistory,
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
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarContent>
        <NavUsersManager items={data.usersManager} />
        <NavAIAssistant items={data.aiassistant} />
        <NavDocsManager items={data.docsManager} />
      </SidebarContent>
    </Sidebar>
  );
}
