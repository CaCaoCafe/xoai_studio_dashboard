"use client";

import * as React from "react";
import { IconLockOpen, IconUserCog } from "@tabler/icons-react";
import { NavUsersManager } from "./nav-users-manager";
import { LandmarkIcon } from "lucide-react";
import { Sidebar, SidebarContent } from "../ui/sidebar";

const data = {
  usersManager: [
    {
      title: "Quản lý người dùng",
      url: "/quan-ly-nguoi-dung",
      icon: IconUserCog,
    },
    {
      title: "Quản lý phòng ban",
      url: "/quan-ly-phong-ban",
      icon: LandmarkIcon as any,
    },
    {
      title: "Tác nhân và quyền hạn",
      url: "#",
      icon: IconLockOpen,
      subItems: [
        { title: "Quản lý tác nhân", url: "/quan-ly-tac-nhan" },
        { title: "Quản lý quyền hạn", url: "/quan-ly-quyen-han" },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props} side="left">
      <SidebarContent>
        <NavUsersManager items={data.usersManager} />
      </SidebarContent>
    </Sidebar>
  );
}
