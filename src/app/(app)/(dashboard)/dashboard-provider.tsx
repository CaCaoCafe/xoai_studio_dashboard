"use client";

import { AISidebar } from "@/components/sidebar/ai-sidebar";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { OfficesSidebar } from "@/components/sidebar/offices-sidebar";
import { ProjectSidebar } from "@/components/sidebar/projects-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";

const pathnameWithoutRightSidebar = [
  "/tao-van-ban",
  "/sua-van-ban",
]

export default function DashboardProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathName = usePathname();
  const hasLeftSidebar =
    pathName === "/quan-ly-van-phong" ||
    pathName.startsWith("/quan-ly-du-an/du-an");

  const defaultRightOpen = !pathnameWithoutRightSidebar.some((path) =>
    pathName.includes(path)
  );

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 84)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
      defaultRightOpen={defaultRightOpen}
    >
      {pathName.startsWith("/quan-ly-van-phong") && <OfficesSidebar variant="inset" />}
      {pathName.startsWith("/quan-ly-du-an/du-an") && (
        <ProjectSidebar variant="inset" />
      )}
      <SidebarInset className="shadow-none! flex flex-row gap-4 bg-sidebar pl-2 pr-4">
        <div className="@container/main flex flex-1 flex-col bg-background rounded-xl">
          {children}
        </div>
      </SidebarInset>

      <AISidebar variant="inset" side="right" />
    </SidebarProvider>
  );
}
