"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { roles } from "./roles";
import PaginationControl from "@/components/pagination-control";
import { useState } from "react";

export default function PermissionManagerPage() {
  const PAGE_SIZE = 20;
  const [currentPage, setCurrentPage] = useState(1);
  const totalItems = roles.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, totalItems);
  const pagedData = roles.slice(startIndex, endIndex);
  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Danh sách quyền đã tạo</h1>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="rounded-full border-primary text-primary"
              >
                <Plus />
                Tùy chọn tạo
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <Plus className="text-primary" />
                Tạo quyền
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem>
                <Plus className="text-primary" /> Tạo cơ quan
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem>
                <Plus className="text-primary" /> Tạo phòng ban
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </SitebarHeader>

      <Table>
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[80px] text-center">STT</TableHead>
            <TableHead>Tên</TableHead>
            <TableHead>Mô tả quyền</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pagedData.map((role, idx) => (
            <TableRow key={role.id}>
              <TableCell className="text-center font-medium">
                {startIndex + idx + 1}
              </TableCell>
              <TableCell>{role.ten}</TableCell>
              <TableCell className="max-w-[800px] whitespace-pre-wrap">
                {role.mo_ta}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* pagination */}
      <div className="mt-4 flex justify-center p-6">
        <PaginationControl
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </>
  );
}
