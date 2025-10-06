import About from "@/components/about";
import SiteFooter from "@/components/site-footer";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Giới thiệu",
  // description: "Hỗ trợ công chức, cán bộ tỉnh Thanh Hóa",
};

export default function Page() {
  return (
    <>
    <About />
    <SiteFooter />
    </>
  )
}
