// import { SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import DashboardProvider from "./admin-dashboard-provider";
import { SidebarInset } from "@/components/ui/sidebar";

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <DashboardProvider>
      <AppSidebar variant="inset" />
      <SidebarInset className="shadow-none! flex flex-row gap-4 bg-sidebar pl-2 pr-4">
        <div className="@container/main flex flex-1 flex-col bg-background rounded-xl">
          {children}
        </div>
      </SidebarInset>
    </DashboardProvider>
  );
}
