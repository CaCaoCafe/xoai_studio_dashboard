"use client";

import { Input } from "./ui/input";
import {
  Briefcase,
  BriefcaseBusiness,
  DatabaseIcon,
  Landmark,
  NewspaperIcon,
  Scale,
  Search,
} from "lucide-react";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import Link from "next/link";
import SiteFooter from "./site-footer";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "./ui/input-group";

export default function Home() {
  return (
    <>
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
                <Button className="bg-gradient-to-r from-[#FF9812] to-[#FFAD76] h-14 px-6! py-4! font-medium text-black">
                  <AutoAwesomeIcon sx={{ fontSize: 15 }} />
                  Trợ lý ảo AI
                </Button>
                <Button className="h-14 px-6! py-4! font-medium" asChild>
                  <Link href="/quan-ly-nguoi-dung">
                    <AdminPanelSettingsOutlinedIcon />
                    Quản trị hệ thống
                  </Link>
                </Button>
                <Button
                  className="h-14 px-6! py-4! font-medium"
                  variant={"outline"}
                >
                  <DatabaseIcon />
                  Lĩnh vực hoạt động
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  className="h-14 px-6! py-4! font-medium"
                  variant={"outline"}
                >
                  <BriefcaseBusiness />
                  Dự án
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

      <SiteFooter />
    </>
  );
}
