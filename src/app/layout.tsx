import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

// const roboto = Roboto({
//   subsets: ["vietnamese", "latin"],
// });

const montserrat = Montserrat({
  subsets: ["vietnamese", "latin"],
})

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
    <html lang="en">
      <body className={`${montserrat.className} antialiased`}>
        {children}
        <Toaster position="top-right" richColors/>
      </body>
    </html>
  );
}
