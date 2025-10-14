"use client";

import Image from "next/image";
import VicCons from "#/viccons.png";
import VicConsFull from "#/victorycons-logo.png";
import Mark from "#/images/mark.png";
import { Button } from "./ui/button";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { LockIcon, LogOut } from "lucide-react";

const frontendUrl = process.env.NEXT_PUBLIC_FRONTEND_URL;

const navigationItems = [
  { href: "/", label: "Trang chủ", type: "link", isExternal: false },
  {
    href: "#",
    label: "Khối Dự Án",
    type: "link",
    isExternal: false,
  },
  {
    href: "#",
    label: "Khối Văn Phòng",
    type: "link",
    isExternal: true,
  },
  {
    href: "#",
    label: "Dữ Liệu Chung",
    type: "link",
    isExternal: true,
  },
  // {
  //   label: "Hệ thống VBPL",
  //   type: "dropdown",
  //   items: [
  //     {
  //       href: frontendUrl + "/tong-hop-vbpl",
  //       label: "Tổng hợp VBPL",
  //       isExternal: true,
  //     },
  //     {
  //       href: frontendUrl + "/van-ban-moi",
  //       label: "Văn bản mới",
  //       isExternal: true,
  //     },
  //     {
  //       href: frontendUrl + "/du-thao-vbpl",
  //       label: "Dự thảo VBPL",
  //       isExternal: true,
  //     },
  //   ],
  // },
];

interface SiteHeaderProps {
  user?: User | null;
}

export default function SiteHeader({ user }: SiteHeaderProps) {
  const pathName = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    // router.push("/dang-nhap");
    router.refresh();
  };

  return (
    <header className="sticky top-0 w-full h-16 bg-background flex items-center justify-between px-6 py-2.5 z-50 transition-all duration-300">
      {/* Logo */}
      <Link href="/" className="flex items-center">
        <Image
          src={VicCons}
          alt="Quốc huy Việt Nam"
          className="h-[34px] w-auto shrink-0 md:hidden"
          priority
        />
        <Image
          src={VicConsFull}
          alt="Quốc huy Việt Nam"
          className="hidden md:block h-[34px] w-auto shrink-0"
          priority
        />
      </Link>

      {/* Navigation Links */}
      <div className="hidden lg:flex items-center gap-4">
        {navigationItems.map((item) => {
          // if (item.type === "dropdown") {
          //   return (
          //     <DropdownMenu key={item.label}>
          //       <DropdownMenuTrigger className="font-normal text-sm flex items-center ">
          //         {item.label}
          //         <ArrowDropDownIcon sx={{ fontSize: 20 }} />
          //       </DropdownMenuTrigger>
          //       <DropdownMenuContent className="px-0 rounded-[8px] w-[130px] py-2">
          //         {item.items?.map((dropdownItem) => (
          //           <DropdownMenuItem
          //             key={dropdownItem.href}
          //             asChild
          //             className="hover:bg-[#FFEBE5]! rounded-none cursor-pointer"
          //           >
          //             <Link
          //               href={dropdownItem.href}
          //               target={dropdownItem.isExternal ? "_blank" : undefined}
          //             >
          //               {dropdownItem.label}
          //             </Link>
          //           </DropdownMenuItem>
          //         ))}
          //       </DropdownMenuContent>
          //     </DropdownMenu>
          //   );
          // }

          return (
            <Button
              key={item.label}
              asChild
              className={cn(
                "text-sm w-fit px-2 text-inherit",
                pathName === item.href && "text-primary"
              )}
              variant="link"
            >
              <Link
                href={item.href!}
                target={item.isExternal ? "_blank" : undefined}
              >
                {item.label}
              </Link>
            </Button>
          );
        })}

        <Button
          asChild
          className="font-medium px-2.5 text-sm bg-gradient-to-l from-[#FF8563] via-[#E1251B] to-[#FF8563]"
        >
          <Link href="#" target="_blank">
            <AutoAwesomeIcon sx={{ fontSize: 15 }} />
            Trợ lý ảo AI
          </Link>
        </Button>
      </div>

      {/* User Component */}
      <div className="flex items-center gap-2">
        {!!user ? (
          <>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2 cursor-pointer px-2 w-[165px] justify-end">
                <Avatar>
                  <AvatarImage src="/images/user-account.svg" />
                  <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <span className="text-sm line-clamp-1 break-all">
                  {user.name}
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-[165px]">
                {navigationItems.map((item, index) => {
                  if (item.type === "dropdown") {
                    return (
                      <DropdownMenuSub key={index}>
                        <DropdownMenuSubTrigger className="lg:hidden">
                          {item.label}
                        </DropdownMenuSubTrigger>
                        {/* <DropdownMenuPortal>
                          <DropdownMenuSubContent>
                            {item.items?.map((dropdownItem) => (
                              <DropdownMenuItem
                                key={dropdownItem.href}
                                className="lg:hidden"
                                asChild
                              >
                                <Link href={dropdownItem.href}>
                                  {dropdownItem.label}
                                </Link>
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuSubContent>
                        </DropdownMenuPortal> */}
                      </DropdownMenuSub>
                    );
                  }

                  return (
                    <DropdownMenuItem
                      key={index}
                      className="lg:hidden"
                      asChild
                    >
                      <Link
                        href={item.href!}
                        target={item.isExternal ? "_blank" : undefined}
                      >
                        {item.label}
                      </Link>
                    </DropdownMenuItem>
                  );
                })}

                <DropdownMenuItem className="lg:hidden" asChild>
                  <Link href={`${frontendUrl}/so-tay-thong-minh/`}>
                    Trợ lý ảo AI
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="lg:hidden" />

                <DropdownMenuItem asChild>
                  <Link href="/doi-mat-khau">
                    <LockIcon />
                    Đổi mật khẩu
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut />
                  Đăng xuất
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          <>
            <Button
              asChild
              className="w-fit font-medium"
              variant="ghost"
            >
              <Link href="/dang-nhap">Đăng nhập</Link>
            </Button>
            <Button
              asChild
              className="w-fit font-medium"
            >
              <Link href="/dang-ky">Đăng ký</Link>
            </Button>
          </>
        )}
      </div>
    </header>
  );
}
