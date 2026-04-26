"use client";

import * as React from "react";
import {
  IconLayoutDashboard,
  IconLockOpen,
  IconUserCog,
} from "@tabler/icons-react";
import { NavUsersManager } from "./nav-users-manager";
import { LandmarkIcon } from "lucide-react";
import { Sidebar, SidebarContent } from "../ui/sidebar";

const data = {
  usersManager: [
    // {
    //   title: "Tổng quan",
    //   url: "/quan-tri-he-thong/tong-quan",
    //   icon: IconLayoutDashboard,
    // },
    {
      title: "Quản lý người dùng",
      url: "/quan-tri-he-thong/quan-ly-nguoi-dung",
      icon: IconUserCog,
    },
    {
      title: "Tác nhân và quyền hạn",
      url: "#",
      icon: IconLockOpen,
      subItems: [
        {
          title: "Quản lý tác nhân",
          url: "/quan-tri-he-thong/quan-ly-tac-nhan",
        },
        {
          title: "Quản lý quyền hạn",
          url: "/quan-tri-he-thong/quan-ly-quyen-han",
        },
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
