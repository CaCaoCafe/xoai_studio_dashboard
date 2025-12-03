"use client";

import { Button } from "@/components/ui/button";
import {
  ArrowDownAz,
  ArrowDownZA,
  CalendarArrowDown,
  CalendarArrowUp,
  ChevronDown,
  ImportIcon,
  MoveLeft,
  MoveRightIcon,
  Plus,
  SearchIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/components/ui/button-group";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { zaloGroups } from "@/lib/mock_data/mock_zalo_gr";
import NotFound from "@/components/not-found";
import Link from "next/link";

interface ZaloGrDetailProps {
  id: string;
  page: number;
}

export default function ZaloGrDetail({ id, page }: ZaloGrDetailProps) {
  const zaloGr = zaloGroups.find((group) => group.id === id);
  if (!zaloGr) {
    return <NotFound />;
  }
  return (
    <div className="py-4 md:ml-4 mb-4 md:rounded-xl bg-background flex-1">
      <div className="px-4 flex items-center justify-between gap-1">
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" className="" size="icon">
            <Link href="/quan-ly-nhom-khach-hang/">
              <MoveLeft className="size-6!" />
            </Link>
          </Button>
          <h1 className="text-[22px]">Nhóm Zalo: {zaloGr.name}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="text-primary border-[#0000003B]" variant="outline">
            <ImportIcon />
            Nhập tệp tin Ship-to
          </Button>
          <Button className="bg-[#B54F2C]">
            <Plus />
            Tạo Khách hàng
          </Button>
        </div>
      </div>

      <div className="px-4 mt-4 flex items-center gap-2 w-full">
        <div className="flex flex-wrap gap-2 flex-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <ButtonGroup>
                <Button variant="outline" size="sm">
                  Địa chỉ Ship-to
                </Button>
                <Button size="icon-sm" variant="outline">
                  <ChevronDown />
                </Button>
              </ButtonGroup>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[120px]">
              <DropdownMenuItem>
                <ArrowDownAz />
                Từ A-Z
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ArrowDownZA />
                Từ Z-A
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <ButtonGroup>
                <Button variant="outline" size="sm">
                  Ngày tạo
                </Button>
                <Button size="icon-sm" variant="outline">
                  <ChevronDown />
                </Button>
              </ButtonGroup>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-0">
              <DropdownMenuItem>
                <CalendarArrowDown />
                Mới nhất
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CalendarArrowUp />
                Cũ nhất
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <ButtonGroup>
                <Button variant="outline" size="sm">
                  Ngày cập nhật
                </Button>
                <Button size="icon-sm" variant="outline">
                  <ChevronDown />
                </Button>
              </ButtonGroup>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-0">
              <DropdownMenuItem>
                <CalendarArrowDown />
                Mới nhất
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CalendarArrowUp />
                Cũ nhất
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <InputGroup className="w-auto lg:w-[360px] shadow">
          <InputGroupInput placeholder="Tìm kiếm khách hàng" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton variant="ghost" size="icon-sm">
              <SearchIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
  );
}
