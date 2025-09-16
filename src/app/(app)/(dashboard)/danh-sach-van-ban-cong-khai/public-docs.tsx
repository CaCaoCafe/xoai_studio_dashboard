"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { publicDocuments } from "./public-docs-data";
import { useEffect, useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import PaginationControl from "@/components/pagination-control";
import { format } from "date-fns";
import { useRouter } from "next/navigation";

export default function PublicDocs() {
  const publicDocs = publicDocuments;
  const allDocs = useMemo(() => {
    return publicDocs;
  }, [publicDocs]);
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const totalItems = allDocs.length;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;
  const pagedData = allDocs.slice(startIndex, endIndex);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);
  const router = useRouter();

  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Danh sách văn bản công khai</h1>
          <Button className="rounded-full">Thêm văn bản</Button>
        </div>
      </SitebarHeader>

      <Table>
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[60px] text-center">STT</TableHead>
            <TableHead>Số ký hiệu</TableHead>
            <TableHead>Ngày ban hành</TableHead>
            <TableHead>Cơ quan ban hành</TableHead>
            <TableHead>Loại văn bản</TableHead>
            <TableHead>Lĩnh vực</TableHead>
            <TableHead>Tài liệu</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pagedData.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-8">
                Không có dữ liệu
              </TableCell>
            </TableRow>
          ) : (
            pagedData.map((item, idx) => (
              <TableRow
                key={item.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => {
                  router.push(`/danh-sach-van-ban-cong-khai/xem-chi-tiet/${item.id}`);
                }}
              >
                <TableCell className="font-medium text-center py-3">
                  {startIndex + idx + 1}
                </TableCell>
                <TableCell className="py-3">{item.so_ky_hieu}</TableCell>
                <TableCell className="py-3">
                  {format(item.ngay_ban_hanh, "dd/MM/yyyy")}
                </TableCell>
                <TableCell className="py-3">{item.co_quan_ban_hanh}</TableCell>
                <TableCell className="py-3">{item.loai_van_ban}</TableCell>
                <TableCell className="py-3">{item.linh_vuc}</TableCell>
                <TableCell className="py-3">
                  <Select>
                    <SelectTrigger className="w-[114px] text-primary data-[placeholder]:text-primary [&_svg]:!text-primary shadow-none border-none font-medium px-1">
                      <SelectValue placeholder="Hành động" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hide">Ẩn văn bản</SelectItem>
                      <SelectItem value="display">Hiện văn bản</SelectItem>
                      {/* <SelectItem value="delete">Xóa văn bản</SelectItem> */}
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))
          )}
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
