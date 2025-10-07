"use client";

import Image from "next/image";
import QuocHuy from "#/logo.png";
import { Input } from "./ui/input";
import { Database, Landmark, Scale, Search } from "lucide-react";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import Link from "next/link";
import SiteFooter from "./site-footer";

// const buttons_list = [
//   {
//     href: "#",
//     label: "Cổng dữ liệu mở tỉnh Thanh Hóa",
//     icon: <Database />,
//   },
//   {
//     href: "#",
//     label: "Sở Tư Pháp tỉnh Thanh Hóa",
//     icon: <Scale />,
//   },
//   {
//     href: "#",
//     label: "Cổng dịch vụ công tỉnh Thanh Hóa",
//     icon: <Landmark />,
//   },
//   {
//     href: "#",
//     label: "Cổng thông tin điện tử tỉnh Thanh Hóa",
//     icon: (
//       <svg
//         width="21"
//         height="20"
//         viewBox="0 0 21 20"
//         fill="none"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         <path
//           d="M18.8333 17.1584L17.6583 18.3334L15.0417 15.7167C14.575 16.0251 14.0833 16.3001 13.55 16.4834C12.1667 16.9667 10.6667 17.0001 9.275 16.5667C8.41667 16.3167 7.63334 15.8751 6.95834 15.3084L4.3 17.9667C3.83334 18.4584 3.025 18.4584 2.53334 17.9667C2.05 17.5001 2.05 16.6667 2.53334 16.2001L5.35 13.3834L7.55834 12.9501C8.16683 13.707 8.97944 14.2738 9.9 14.5834C10.8667 14.8751 11.9333 14.8667 12.8917 14.5501C13.1333 14.4751 13.3667 14.3834 13.5833 14.2667L6.83334 7.50008L5.35834 8.98341L3 6.62508L7.125 2.50008L10.6583 3.67508L8 6.33341L14.925 13.2417C15.0833 13.0917 15.2083 12.9417 15.3333 12.7751C16.5833 11.1334 16.6833 8.68341 15.575 6.66675C14.4833 4.64175 12.5833 2.95841 10.5 1.66675C11.675 2.08341 12.8 2.64175 13.8333 3.36675C14.8667 4.09175 15.8583 4.94175 16.6083 6.04175C17.3583 7.11675 17.8917 8.43341 18 9.82508C18.0833 11.2251 17.7167 12.6917 16.9167 13.8751C16.75 14.1667 16.5333 14.4001 16.3333 14.6334L18.8333 17.1584Z"
//           fill="black"
//         />
//       </svg>
//     ),
//   },
// ];

export default function Home() {
  return (
    <>
      <div className="w-full flex flex-col flex-1 justify-center items-center py-10 px-10">
        <div className="flex flex-col gap-6 items-center justify-center max-w-full lg:max-w-[60vw]">
          <Image src={QuocHuy} alt="Quốc Huy" className="size-16" />

          <p className="text-[28px] leading-9 text-center font-medium bg-gradient-to-r from-[#682413] to-[#FF4112] bg-clip-text text-transparent">
            Trợ lý ảo AI - Hỗ trợ cán bộ, công chức tỉnh Thanh Hóa
          </p>

          <div className="relative w-full">
            <Input
              className="rounded-full h-16 border border-[#4F49502E] px-4 w-full text-base!"
              placeholder="Nhập thông tin tìm kiếm"
            />
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2" />
          </div>

          <div className="mt-10 flex flex-col gap-6 w-full items-center">
            <p className="font-medium text-base text-[#1D1B2099]">
              Cổng thông tin
            </p>
            <Separator />
            <div className="grid grid-cols-1 gap-4 w-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="rounded-full bg-gradient-to-r from-[#FF9812] to-[#FFAD76] h-14 px-6! py-4! font-medium text-black">
                  <AutoAwesomeIcon sx={{ fontSize: 15 }} />
                  Trợ lý ảo AI
                </Button>
                <Button
                  className="rounded-full h-14 px-6! py-4! font-medium"
                  asChild
                >
                  <Link href="/quan-ly-nguoi-dung">
                    <AdminPanelSettingsOutlinedIcon />
                    Quản trị hệ thống
                  </Link>
                </Button>
                <Button
                  className="rounded-full h-14 px-6! py-4! font-medium"
                  variant={"outline"}
                >
                  Cổng dữ liệu mở tỉnh Thanh Hóa
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  className="rounded-full h-14 px-6! py-4! font-medium"
                  variant={"outline"}
                >
                  <Scale />
                  Sở Tư Pháp tỉnh Thanh Hóa
                </Button>
                <Button
                  className="rounded-full h-14 px-6! py-4! font-medium"
                  variant={"outline"}
                >
                  <Landmark />
                  Cổng dịch vụ công tỉnh Thanh Hóa
                </Button>
              </div>
              <Button
                className="rounded-full h-14 px-6! py-4! font-medium"
                variant={"outline"}
              >
                <svg
                  width="21"
                  height="20"
                  viewBox="0 0 21 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18.8333 17.1584L17.6583 18.3334L15.0417 15.7167C14.575 16.0251 14.0833 16.3001 13.55 16.4834C12.1667 16.9667 10.6667 17.0001 9.275 16.5667C8.41667 16.3167 7.63334 15.8751 6.95834 15.3084L4.3 17.9667C3.83334 18.4584 3.025 18.4584 2.53334 17.9667C2.05 17.5001 2.05 16.6667 2.53334 16.2001L5.35 13.3834L7.55834 12.9501C8.16683 13.707 8.97944 14.2738 9.9 14.5834C10.8667 14.8751 11.9333 14.8667 12.8917 14.5501C13.1333 14.4751 13.3667 14.3834 13.5833 14.2667L6.83334 7.50008L5.35834 8.98341L3 6.62508L7.125 2.50008L10.6583 3.67508L8 6.33341L14.925 13.2417C15.0833 13.0917 15.2083 12.9417 15.3333 12.7751C16.5833 11.1334 16.6833 8.68341 15.575 6.66675C14.4833 4.64175 12.5833 2.95841 10.5 1.66675C11.675 2.08341 12.8 2.64175 13.8333 3.36675C14.8667 4.09175 15.8583 4.94175 16.6083 6.04175C17.3583 7.11675 17.8917 8.43341 18 9.82508C18.0833 11.2251 17.7167 12.6917 16.9167 13.8751C16.75 14.1667 16.5333 14.4001 16.3333 14.6334L18.8333 17.1584Z"
                    fill="black"
                  />
                </svg>
                Sở Thông tin điện tử tỉnh Thanh Hóa
              </Button>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </>
  );
}
