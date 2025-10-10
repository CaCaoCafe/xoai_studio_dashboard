"use client";

import Image from "next/image";
import QuocHuy from "#/logo.png";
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
import { LogOut } from "lucide-react";

const frontendUrl = process.env.NEXT_PUBLIC_FRONTEND_URL;

const navigationItems = [
  { href: "/", label: "Trang chủ", type: "link", isExternal: false },
  {
    href: "/gioi-thieu",
    label: "Giới thiệu",
    type: "link",
    isExternal: false,
  },
  {
    href: frontendUrl + "/so-tay-thong-minh",
    label: "Sổ tay thông minh",
    type: "link",
    isExternal: true,
  },
  {
    label: "Hệ thống VBPL",
    type: "dropdown",
    items: [
      {
        href: frontendUrl + "/tong-hop-vbpl",
        label: "Tổng hợp VBPL",
        isExternal: true,
      },
      {
        href: frontendUrl + "/van-ban-moi",
        label: "Văn bản mới",
        isExternal: true,
      },
      {
        href: frontendUrl + "/du-thao-vbpl",
        label: "Dự thảo VBPL",
        isExternal: true,
      },
    ],
  },
  {
    href: "https://paknvbqppl.moj.gov.vn",
    label: "Phản ánh chính sách",
    type: "link",
    isExternal: true,
  },
  {
    href: "https://tgpl.moj.gov.vn",
    label: "Trợ giúp pháp lý",
    type: "link",
    isExternal: true,
  },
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
    <header className="sticky top-0 w-full h-16 flex items-center justify-between px-6 py-2.5 bg-[#531809] z-50 transition-all duration-300 border-b border-solid border-[#FFD24D]">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2">
        <Image
          src={QuocHuy}
          alt="Quốc huy Việt Nam"
          className="size-[34px] shrink-0"
          priority
        />
        <div className="flex flex-col shrink-0">
          <p className="text-[#FFD24D] font-medium text-sm">Trợ lý ảo AI</p>
          <p className="text-[10px] font-medium text-white line-clamp-1 break-all hidden sm:flex">
            Hỗ trợ Cán bộ, công chức tỉnh Thanh Hoá
          </p>
        </div>
      </Link>

      {/* Navigation Links */}
      <div className="hidden lg:flex items-center gap-4">
        {navigationItems.map((item) => {
          if (item.type === "dropdown") {
            return (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger className="text-white font-normal text-sm flex items-center hover:text-[#FFD24D]">
                  {item.label}
                  <ArrowDropDownIcon sx={{ fontSize: 20 }} />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="px-0 rounded-[8px] w-[130px] py-2">
                  {item.items?.map((dropdownItem) => (
                    <DropdownMenuItem
                      key={dropdownItem.href}
                      asChild
                      className="hover:bg-[#FFEBE5]! rounded-none cursor-pointer"
                    >
                      <Link
                        href={dropdownItem.href}
                        target={dropdownItem.isExternal ? "_blank" : undefined}
                      >
                        {dropdownItem.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            );
          }

          return (
            <Button
              key={item.href}
              asChild
              className={cn(
                "text-sm bg-transparent hover:bg-transparent px-0 w-fit font-normal hover:text-[#FFD24D]",
                pathName === item.href && "text-[#FFD24D]"
              )}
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
          className="rounded-full bg-gradient-to-r from-[#FF9812] to-[#FFAD76] font-medium px-2.5 text-sm text-black"
        >
          <Link href={`${frontendUrl}/so-tay-thong-minh/`} target="_blank">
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
              <DropdownMenuTrigger className="flex items-center gap-2 cursor-pointer px-2 w-[165px] justify-end" >
                <Avatar>
                  <AvatarImage src="/images/user-account.svg" />
                  <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <span className="text-white text-sm line-clamp-1 break-all">
                  {user.name}
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-[165px]">
                {navigationItems.map((item) => {
                  if (item.type === "dropdown") {
                    return (
                      <DropdownMenuSub key={item.label}>
                        <DropdownMenuSubTrigger className="lg:hidden">
                          {item.label}
                        </DropdownMenuSubTrigger>
                        <DropdownMenuPortal>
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
                        </DropdownMenuPortal>
                      </DropdownMenuSub>
                    );
                  }

                  return (
                    <DropdownMenuItem
                      key={item.href}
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
              className="bg-transparent hover:bg-transparent text-white w-fit px-3 font-medium"
            >
              <Link href="/dang-nhap">Đăng nhập</Link>
            </Button>
            <Button
              asChild
              className="bg-white text-[#CC5F33] w-fit px-4 font-medium rounded-full hover:bg-white/90 hover:text-[#CC5F33]"
            >
              <Link href="/dang-ky">Đăng ký</Link>
            </Button>
          </>
        )}
      </div>

      <Image
        src={Mark}
        alt="Mark"
        className="absolute -bottom-2 left-0 w-full h-2 object-cover bg-[#531809]"
      />
    </header>
  );
}
