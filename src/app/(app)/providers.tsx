"use client";

export default function Providers({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex flex-col flex-1 min-h-screen bg-sidebar">
      {children}
    </main>
  );
}
