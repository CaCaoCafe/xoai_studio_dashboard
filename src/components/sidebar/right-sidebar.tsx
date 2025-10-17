"use client";

import { SidebarRight } from "../ui/sidebar";
import AiAssistant from "../legal-docs/ai-assistant";

export function RightSidebar({
  ...props
}: React.ComponentProps<typeof SidebarRight>) {
  return (
    <SidebarRight collapsible="offcanvas" {...props} side="right" className="p-0">
      <div className="w-full h-full pb-4 pr-4">
        <AiAssistant className="max-w-xs h-full! bg-background" />
      </div>
    </SidebarRight>
  );
}
