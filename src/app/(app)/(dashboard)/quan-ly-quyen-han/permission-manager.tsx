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
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import PaginationControl from "@/components/pagination-control";
import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

export default function PermissionManagerPage() {
  const PAGE_SIZE = 20;
  const [currentPage, setCurrentPage] = useState(1);

  const [isCreatePermOpen, setIsCreatePermOpen] = useState(false);
  const [permName, setPermName] = useState("");
  const [permDesc, setPermDesc] = useState("");


  // const totalItems = perms.length;
  // const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  // const startIndex = (currentPage - 1) * PAGE_SIZE;
  // const endIndex = Math.min(startIndex + PAGE_SIZE, totalItems);
  // const pagedData = perms.slice(startIndex, endIndex);
  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Danh sách quyền đã tạo</h1>
          <Button
            onClick={() => setIsCreatePermOpen(true)}
            className="rounded-full"
          >
            <Plus />
            Tạo quyền
          </Button>
        </div>
      </SitebarHeader>

      {/* Create Perm Dialog */}
      <Dialog open={isCreatePermOpen} onOpenChange={setIsCreatePermOpen}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Tạo quyền
            </DialogTitle>
            <DialogDescription className="hidden">
              Nhập tên quyền để tạo mới trong hệ thống.
            </DialogDescription>
          </DialogHeader>

          <Input
            placeholder="Tên quyền"
            className="h-14 rounded border-[#0000003B]"
            value={permName}
            onChange={(e) => setPermName(e.target.value)}
          />

          <Input
            placeholder="Mô tả"
            className="h-14 rounded border-[#0000003B]"
            value={permDesc}
            onChange={(e) => setPermDesc(e.target.value)}
          />

         

          <DialogFooter>
            <DialogClose asChild>
              <Button
                className="bg-primary text-white hover:bg-primary/90 rounded-full"
                onClick={() => {
                  setIsCreatePermOpen(false);
                  setPermName("");
                }}
              >
                Tạo quyền
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Table>
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[80px] text-center">STT</TableHead>
            <TableHead>Tên quyền hạn</TableHead>
            <TableHead>Mô tả quyền hạn</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* {pagedData.map((perm, idx) => (
            <TableRow key={perm.id}>
              <TableCell className="text-center font-medium">
                {startIndex + idx + 1}
              </TableCell>
              <TableCell>{perm.ten}</TableCell>
              <TableCell className="max-w-[800px] whitespace-pre-wrap">
                {perm.mo_ta}
              </TableCell>
            </TableRow>
          ))} */}
        </TableBody>
      </Table>

      {/* pagination */}
      <div className="mt-4 flex justify-center p-6">
        {/* <PaginationControl
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        /> */}
      </div>
    </>
  );
}
