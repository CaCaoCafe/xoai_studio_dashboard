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
  {
    href: "/quan-ly-lich-su",
    label: "Quản lý lịch sử",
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
        "sticky top-0 z-50 h-16 w-full border-b border-border bg-card/95 px-6 py-2.5 backdrop-blur",
        "flex items-center justify-between shadow-sm transition-all duration-300"
      )}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center pr-4 gap-3">
        <Image
          src={SenVang}
          alt="Xoài Studio Logo"
          className="max-h-[34px] w-auto shrink-0"
          priority
        />
      </Link>

      {/* Navigation Links */}
      <div className="hidden lg:flex items-center gap-1.5">
        {navigationItems.map((item) => {
          return (
            <Button
              key={item.label}
              asChild
              className={cn(
                "h-9 w-fit rounded-md px-3 text-sm text-foreground/80 hover:bg-primary/10 hover:text-foreground",
                "data-[active=true]:bg-primary/15 data-[active=true]:text-primary data-[active=true]:font-semibold"
              )}
              variant="ghost"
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
