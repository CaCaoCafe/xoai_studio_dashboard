"use client";

import {
  Bar,
  Progress,
  AppProgressProvider as ProgressProvider,
} from "@bprogress/next";

export default function Providers({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ProgressProvider
      height="3px"
      options={{ showSpinner: false, template: null }}
      shallowRouting
    >
      <Progress>
        <Bar className="!bg-primary" />
      </Progress>
      <main className="flex flex-col flex-1 min-h-screen bg-sidebar">
        {children}
      </main>
    </ProgressProvider>
  );
}
