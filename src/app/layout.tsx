import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "./theme-provider";

// const roboto = Roboto({
//   subsets: ["vietnamese", "latin"],
// });

const montserrat = Montserrat({
  subsets: ["vietnamese", "latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s - VictoryCons",
    default: "Trợ lý ảo AI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${montserrat.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
          enableColorScheme
          enableSystem
        >
          {children}
        </ThemeProvider>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
