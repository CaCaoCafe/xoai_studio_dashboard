"use client";

import { AgentMonitorSidebar } from "@/components/sidebar/agent-monitor-sidebar";
import { GiamSatAgentSidebar } from "@/components/sidebar/giam-sat-agent-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";

export default function DashboardProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathName = usePathname();

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      {pathName.startsWith("/theo-doi-agent") && (
        <AgentMonitorSidebar variant="inset" />
      )}

      {pathName.startsWith("/giam-sat-agent") && (
        <GiamSatAgentSidebar variant="inset" />
      )}

      <SidebarInset className="shadow-none! flex flex-row gap-4 bg-sidebar md:mr-4 mt-2! md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-4 md:rounded-t-xl">
        <div className="@container/main flex flex-1 flex-col  md:rounded-t-xl">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
