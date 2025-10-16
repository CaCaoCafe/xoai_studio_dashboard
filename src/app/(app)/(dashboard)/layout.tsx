import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import AiAssistant from "@/components/legal-docs/ai-assistant";

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset className="shadow-none! flex flex-row gap-4 bg-sidebar px-4">
        <div className="@container/main flex flex-1 flex-col bg-background rounded-lg">{children}</div>
        <AiAssistant className="max-w-xs h-full! bg-background" />
      </SidebarInset>
    </SidebarProvider>
  );
}
