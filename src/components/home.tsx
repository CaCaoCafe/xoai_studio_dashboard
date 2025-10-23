"use client";

import {
  BriefcaseBusiness,
  DatabaseIcon,
  NewspaperIcon,
  Search,
} from "lucide-react";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import Link from "next/link";
import SiteFooter from "./site-footer";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "./ui/input-group";
import { SidebarInset, SidebarProvider } from "./ui/sidebar";
import { AppSidebar } from "./sidebar/app-sidebar";

export default function Home() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset className="shadow-none! flex flex-row gap-4 bg-sidebar px-4 pb-2">
        <div className="@container/main flex flex-1 flex-col bg-background rounded-xl">
          <div className="w-full flex flex-col flex-1 justify-center items-center py-10 px-10">
            <div className="flex flex-col gap-6 items-center justify-center max-w-full lg:max-w-[60vw]">
              <p className="text-[28px] leading-9 text-center font-bold bg-gradient-to-r from-[#682413] to-[#FF4112] bg-clip-text text-transparent">
                Trợ lý ảo AI - Hỏi đáp về dữ liệu
              </p>

              <InputGroup className="h-16 border border-[#0000003B] text-base pr-2">
                <InputGroupInput
                  placeholder="Nhập thông tin tìm kiếm"
                  className="text-base!"
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    aria-label="Search"
                    title="Search"
                    size="icon-sm"
                  >
                    <Search className="size-5" />
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>

              <div className="mt-10 flex flex-col gap-6 w-full items-center">
                <p className="font-medium text-base text-[#1D1B2099]">
                  Cổng thông tin
                </p>
                <Separator />
                <div className="grid grid-cols-1 gap-4 w-full">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button
                      className="h-14 px-6! py-4! font-medium"
                      variant={"outline"}
                    >
                      <DatabaseIcon />
                      Lĩnh vực hoạt động
                    </Button>
                    <Button
                      asChild
                      className="h-14 px-6! py-4! font-medium"
                      variant={"outline"}
                    >
                      <Link href="/quan-ly-du-an">
                        <BriefcaseBusiness />
                        Dự án
                      </Link>
                    </Button>
                    <Button
                      className="h-14 px-6! py-4! font-medium"
                      variant={"outline"}
                    >
                      <NewspaperIcon />
                      Tin tức
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* <SiteFooter /> */}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
