"use client";

import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export default function Providers({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathName = usePathname();

  return (
    <main
      className={cn(
        "flex flex-col flex-1 min-h-screen bg-sidebar",
        // pathName === "/" ? "bg-background" : "bg-sidebar"
      )}
    >
      {children}
    </main>
  );
}
