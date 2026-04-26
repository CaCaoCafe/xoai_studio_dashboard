"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import {
  Bar,
  Progress,
  AppProgressProvider as ProgressProvider,
} from "@bprogress/next";
import { TooltipProvider } from "@/components/ui/tooltip";

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <ProgressProvider
        height="3px"
        options={{ showSpinner: false, template: null }}
        shallowRouting
      >
        <Progress>
          <Bar className="!bg-primary" />
        </Progress>
        <TooltipProvider delayDuration={0}>{children}</TooltipProvider>
      </ProgressProvider>
    </NextThemesProvider>
  );
}