import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "../ui/sidebar";
import { cn } from "@/lib/utils";
// import { SidebarTrigger } from "@/components/ui/sidebar";

export function SitebarHeader({
  showTrigger = true,
  className,
  children,
}: Readonly<{
  showTrigger?: boolean;
  className?: string;
  children: React.ReactNode;
}>) {
  return (
    <header
      className={cn(
        "flex shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)",
        className
      )}
    >
      <div className="flex w-full items-center gap-1 p-3.5 lg:gap-2">
        {showTrigger && (
          <>
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mx-2 data-[orientation=vertical]:h-4"
            />
          </>
        )}
        {children}
      </div>
    </header>
  );
}
