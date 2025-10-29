"use client";

import { Icons } from "@/components/icons";
import PaginationControl from "@/components/pagination-control";
import { LeftSidebarToggle } from "@/components/sidebar/sidebar-toggle";
import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useIsMobile } from "@/hooks/use-mobile";
import { ChevronDown, PencilLine, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

interface ProjectsManagerPageProps {
  id: string;
  page: number;
}

export default function LegalDocsManager({
  id,
  page,
}: ProjectsManagerPageProps) {
  const router = useRouter();
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const { toggleRightSidebar, rightState } = useSidebar();
  const isMobile = useIsMobile();

  const [currentPage, setCurrentPage] = useState(page);
  const totalPages = 10; // mock data
  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    router.push(
      `/quan-ly-du-an/du-an/${id}/quan-ly-ho-so-phap-ly?trang=${newPage}`
    );
  };
  return (
    <>
      <SitebarHeader showTrigger={false}>
        <div className="grid grid-cols-1 gap-3 w-full">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-xl font-medium line-clamp-1">
                Quản lý Hồ Sơ Pháp Lý
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button size={isMobile ? "icon" : "default"} asChild>
                <a
                  href={`/quan-ly-du-an/du-an/${id}/quan-ly-ho-so-phap-ly/tao-van-ban`}
                >
                  <Plus />
                  {!isMobile && "Thêm văn bản mới"}
                </a>
              </Button>

              <Button
                size="icon"
                variant="outline"
                className="border-[#0000003B] shadow-sm [&_svg]:size-5!"
                onClick={() => toggleRightSidebar()}
              >
                <Icons.ai />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <ButtonGroup>
              <Button variant="outline" size="sm">
                Ngày cập nhật:
              </Button>
              <Button variant="outline" size="sm" className="text-primary">
                Hôm nay <ChevronDown />
              </Button>
            </ButtonGroup>

            <ButtonGroup>
              <Button variant="outline" size="sm">
                Người tạo:
              </Button>
              <Button variant="outline" size="sm" className="text-primary">
                Hoàng Anh <ChevronDown />
              </Button>
            </ButtonGroup>

            <ButtonGroup>
              <Button variant="outline" size="sm">
                Nhóm văn bản:
              </Button>
              <Button variant="outline" size="sm" className="text-primary">
                Chủ đầu tư <ChevronDown />
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </SitebarHeader>

      <Table>
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[60px] text-center">STT</TableHead>
            <TableHead>Tên văn bản</TableHead>
            <TableHead>Cập nhật lần cuối</TableHead>
            <TableHead>Người tạo</TableHead>
            <TableHead>Nhóm văn bản</TableHead>
            <TableHead>Hành động</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow
            className="hover:bg-sidebar-accent/75"
            // onClick={() => {
            //   router.push(`/quan-ly-du-an/du-an/p001/quan-ly-ho-so-phap-ly`);
            // }}
          >
            <TableCell className="text-center">1</TableCell>
            <TableCell>
              <div className="flex items-center gap-1">
                <Icons.file_powerpoint /> HĐ LAN ANH
              </div>
            </TableCell>
            <TableCell>15:40 15/10/2025</TableCell>
            <TableCell>Hoàng Anh</TableCell>
            <TableCell className="whitespace-normal">
              CHU DAU TU &gt; PHAP LY BAN QLDA
            </TableCell>
            <TableCell>
              <ButtonGroup>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    // setIsEditProjectOpen(true);
                  }}
                >
                  <a
                    href={`/quan-ly-du-an/du-an/${id}/quan-ly-ho-so-phap-ly/sua-van-ban/van-ban-id`}
                  >
                    <PencilLine />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsConfirmDeleteOpen(true);
                  }}
                >
                  <Trash2 />
                </Button>
              </ButtonGroup>
            </TableCell>
          </TableRow>

          <TableRow
            className="hover:bg-sidebar-accent/75"
            // onClick={() => {
            //   router.push(`/quan-ly-du-an/du-an/p001/quan-ly-ho-so-phap-ly`);
            // }}
          >
            <TableCell className="text-center">2</TableCell>
            <TableCell>
              <div className="flex items-center gap-1">
                <Icons.file_img /> Ban chup_HĐ
              </div>
            </TableCell>
            <TableCell>15:40 15/10/2025</TableCell>
            <TableCell>Hoàng Anh</TableCell>
            <TableCell className="whitespace-normal">
              CHU DAU TU &gt; ... &gt; QUAN LY DA &gt; THU MUC B
            </TableCell>
            <TableCell>
              <ButtonGroup>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    // setIsEditProjectOpen(true);
                  }}
                >
                  <a
                    href={`/quan-ly-du-an/du-an/${id}/quan-ly-ho-so-phap-ly/sua-van-ban/van-ban-id`}
                  >
                    <PencilLine />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsConfirmDeleteOpen(true);
                  }}
                >
                  <Trash2 />
                </Button>
              </ButtonGroup>
            </TableCell>
          </TableRow>

          <TableRow
            className="hover:bg-sidebar-accent/75"
            // onClick={() => {
            //   router.push(`/quan-ly-du-an/du-an/p001/quan-ly-ho-so-phap-ly`);
            // }}
          >
            <TableCell className="text-center">3</TableCell>
            <TableCell>
              <div className="flex items-center gap-1">
                <Icons.file_doc /> HO_SO_SAO_LUU
              </div>
            </TableCell>
            <TableCell>15:40 15/10/2025</TableCell>
            <TableCell>Hoàng Anh</TableCell>
            <TableCell className="whitespace-normal">
              CHU DAU TU &gt; ... &gt; QUAN LY DA &gt; THU MUC B
            </TableCell>
            <TableCell>
              <ButtonGroup>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    // setIsEditProjectOpen(true);
                  }}
                >
                  <a
                    href={`/quan-ly-du-an/du-an/${id}/quan-ly-ho-so-phap-ly/sua-van-ban/van-ban-id`}
                  >
                    <PencilLine />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsConfirmDeleteOpen(true);
                  }}
                >
                  <Trash2 />
                </Button>
              </ButtonGroup>
            </TableCell>
          </TableRow>

          <TableRow
            className="hover:bg-sidebar-accent/75"
            // onClick={() => {
            //   router.push(`/quan-ly-du-an/du-an/p001/quan-ly-ho-so-phap-ly`);
            // }}
          >
            <TableCell className="text-center">4</TableCell>
            <TableCell>
              <div className="flex items-center gap-1">
                <Icons.file_pdf /> HĐ MAU
              </div>
            </TableCell>
            <TableCell>15:40 15/10/2025</TableCell>
            <TableCell>Hoàng Anh</TableCell>
            <TableCell className="whitespace-normal">
              CHU DAU TU &gt; ... &gt; QUAN LY DA &gt; THU MUC B
            </TableCell>
            <TableCell>
              <ButtonGroup>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    // setIsEditProjectOpen(true);
                  }}
                >
                  <a
                    href={`/quan-ly-du-an/du-an/${id}/quan-ly-ho-so-phap-ly/sua-van-ban/van-ban-id`}
                  >
                    <PencilLine />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsConfirmDeleteOpen(true);
                  }}
                >
                  <Trash2 />
                </Button>
              </ButtonGroup>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>

      {/* pagination */}
      {totalPages > 1 && (
        <div className="mt-4 flex p-6">
          <PaginationControl
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}

      {/* Delete Project Dialog */}
      <Dialog
        open={isConfirmDeleteOpen}
        onOpenChange={(open) => setIsConfirmDeleteOpen(open)}
      >
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Thông báo
            </DialogTitle>
            <DialogDescription>
              Bạn có chắc chắn muốn xóa văn bản này không?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="pt-2">
            <DialogClose asChild>
              <Button variant="outline">Hủy</Button>
            </DialogClose>
            <Button
              onClick={() => {
                toast.success("Xóa dự án thành công!");
                setIsConfirmDeleteOpen(false);
              }}
            >
              Xóa văn bản
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
