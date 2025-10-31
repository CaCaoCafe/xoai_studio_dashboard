"use client";

import * as React from "react";
import Image from "next/image";
import VicCons from "#/viccons.png";
import VicConsFull from "#/victorycons-logo.png";
import { Button } from "./ui/button";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { LockIcon, LogOut, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

const navigationItems = [
  { href: "/", label: "Trang chủ", type: "link", isExternal: false },
  {
    href: "/quan-ly-du-an",
    label: "Quản lý Dự Án",
    type: "link",
    isExternal: false,
  },
  {
    href: "/quan-ly-van-phong",
    label: "Quản lý Văn Phòng",
    type: "link",
    isExternal: false,
  },
  {
    href: "/quan-ly-du-lieu-chung",
    label: "Quản lý Dữ Liệu Chung",
    type: "link",
    isExternal: false,
  },
  {
    href: "/quan-ly-nguoi-dung",
    label: "Quản trị hệ thống",
    type: "link",
    isExternal: false,
  },
];

interface SiteHeaderProps {
  user?: User | null;
}

export default function SiteHeader({ user }: SiteHeaderProps) {
  const pathName = usePathname();
  const router = useRouter();

  const { setTheme, resolvedTheme } = useTheme();

  const toggleTheme = React.useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    // router.push("/dang-nhap");
    router.refresh();
  };

  return (
    <header
      className={cn(
        "sticky top-0 w-full h-16 flex items-center justify-between px-6 py-2.5 z-50 transition-all duration-300 bg-sidebar"
        // pathName === "/" ? "bg-background" : "bg-sidebar"
      )}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center pr-4">
        <Image
          src={VicCons}
          alt="Quốc huy Việt Nam"
          className="max-h-[34px] w-auto shrink-0 md:hidden"
          priority
        />
        <Image
          src={VicConsFull}
          alt="Quốc huy Việt Nam"
          className="hidden md:block max-h-[34px] w-auto shrink-0"
          priority
        />
      </Link>

      {/* Navigation Links */}
      <div className="hidden lg:flex items-center gap-3">
        {navigationItems.map((item) => {
          return (
            <Button
              key={item.label}
              asChild
              className={cn(
                "text-sm w-fit px-2 text-inherit capitalize",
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
                      </DropdownMenuSub>
                    );
                  }

                  return (
                    <DropdownMenuItem key={index} className="lg:hidden" asChild>
                      <Link
                        href={item.href!}
                        target={item.isExternal ? "_blank" : undefined}
                      >
                        {item.label}
                      </Link>
                    </DropdownMenuItem>
                  );
                })}

                <DropdownMenuSeparator className="lg:hidden" />

                <DropdownMenuItem
                  onClick={(e) => {
                    e.preventDefault();
                    toggleTheme();
                  }}
                >
                  {/* <Icons.mode_switcher /> */}
                  <SunIcon className="hidden [html.dark_&]:block" />
                  <MoonIcon className="hidden [html.light_&]:block" />
                  Chế độ {resolvedTheme === "dark" ? "sáng" : "tối"}
                </DropdownMenuItem>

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
            <Button asChild className="w-fit font-medium" variant="ghost">
              <Link href="/dang-nhap">Đăng nhập</Link>
            </Button>
            <Button asChild className="w-fit font-medium">
              <Link href="/dang-ky">Đăng ký</Link>
            </Button>
          </>
        )}
      </div>
    </header>
  );
}
