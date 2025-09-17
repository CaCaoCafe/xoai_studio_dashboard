import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const roboto = Roboto({
  subsets: ["vietnamese", "latin"],
});

// const roboto_mono = Roboto_Mono({
//   subsets: ["vietnamese", "latin"],
// });

export const metadata: Metadata = {
  title: "Trợ lý ảo AI",
  description: "Hỗ trợ công chức, cán bộ tỉnh Thanh Hóa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.className} antialiased`}>
        {children}
        <Toaster position="top-right"/>
      </body>
    </html>
  );
}
