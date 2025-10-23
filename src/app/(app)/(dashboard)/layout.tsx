// import { SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import AiAssistant from "@/components/legal-docs/ai-assistant";
import DashboardProvider from "./dashboard-provider";
import { SidebarInset } from "@/components/ui/sidebar";
import { AISidebar } from "@/components/sidebar/ai-sidebar";

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <DashboardProvider>
      {/* <AppSidebar variant="inset" /> */}
      <SidebarInset className="shadow-none! flex flex-row gap-4 bg-sidebar px-4">
        <div className="@container/main flex flex-1 flex-col bg-background rounded-xl">
          {children}
        </div>
      </SidebarInset>
      <AISidebar variant="inset" side="right" className=""/>
    </DashboardProvider>
  );
}
