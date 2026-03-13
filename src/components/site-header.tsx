"use client";

import * as React from "react";
import Image from "next/image";
import SenVang from "#/senvang-logo.png";
import { Button } from "./ui/button";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { LockIcon, LogOut } from "lucide-react";
import { useIsClient } from "usehooks-ts";

const navigationItems = [
  // {
  //   href: "/tong-quan",
  //   label: "Tổng quan",
  // },
  // {
  //   href: "/theo-doi-agent/nhat-ky-lam-viec",
  //   label: "Quản lý Agent",
  // },
  {
    href: "/quan-ly-don-hang",
    label: "Quản lý đơn hàng",
  },
  {
    href: "/quan-ly-khach-hang",
    label: "Quản lý khách hàng",
  },
  {
    href: "/giam-sat-agent/trang-thai-he-thong",
    label: "Giám sát Agent",
  },
  {
    href: "/quan-tri-he-thong",
    label: "Quản trị hệ thống",
  },
];

interface SiteHeaderProps {
  user?: User | null;
}

export default function SiteHeader({ user }: SiteHeaderProps) {
  const router = useRouter();
  const pathName = usePathname();
  const isClient = useIsClient();

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    // router.push("/dang-nhap");
    router.refresh();
  };

  return (
    <header
      className={cn(
        "sticky top-0 w-full h-16 flex items-center justify-between px-6 py-2.5 z-50 transition-all duration-300 bg-background",
        "shadow"
      )}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center pr-4 gap-3">
        <Image
          src={SenVang}
          alt="Sen Vàng Logo"
          className="max-h-[34px] w-auto shrink-0"
          priority
        />
        <h1 className="font-semibold text-primary mt-0.5 line-clamp-1">
          Sen vàng
        </h1>
      </Link>

      {/* Navigation Links */}
      <div className="hidden lg:flex items-center gap-1.5">
        {navigationItems.map((item) => {
          return (
           <Button
              key={item.label}
              asChild
              className={cn(
                "text-sm w-fit px-2 text-inherit",
                "data-[active=true]:text-primary data-[active=true]:underline data-[active=true]:font-semibold"
              )}
              variant="link"
              data-active={isClient && pathName.startsWith(item.href!)}
            >
              <Link href={item.href!}>{item.label}</Link>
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
                {navigationItems.map((item, index) => (
                  <DropdownMenuItem key={index} className="lg:hidden" asChild>
                    <Link href={item.href!}>{item.label}</Link>
                  </DropdownMenuItem>
                ))}

                <DropdownMenuSeparator className="lg:hidden" />

                {/* <DropdownMenuItem
                  onClick={(e) => {
                    e.preventDefault();
                    toggleTheme();
                  }}
                >
                  <SunIcon className="hidden [html.dark_&]:block" />
                  <MoonIcon className="hidden [html.light_&]:block" />
                  Chế độ {resolvedTheme === "dark" ? "sáng" : "tối"}
                </DropdownMenuItem> */}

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
          </>
        )}
      </div>
    </header>
  );
}
