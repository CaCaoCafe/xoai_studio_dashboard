"use client";

import { PanelLeftClose, PanelRightClose } from "lucide-react";
import { Button } from "../ui/button";
import { useSidebar } from "../ui/sidebar";

interface SidebarToggleProps {
  className?: string;
}

function RightSidebarToggle({ className }: SidebarToggleProps) {
  const { toggleRightSidebar } = useSidebar();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleRightSidebar}
      className={className}
    >
      <PanelRightClose />
    </Button>
  );
}

function LeftSidebarToggle({ className }: SidebarToggleProps) {
  const { toggleSidebar } = useSidebar();
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleSidebar}
      className={className}
    >
      <PanelLeftClose />
    </Button>
  );
}

export { RightSidebarToggle, LeftSidebarToggle };
