"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import PaginationControl from "@/components/pagination-control";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { getDocuments } from "@/lib/data/van-ban";
import useSWR from "swr";

interface PublicDocsProps {
  page: number;
}

export default function PublicDocs({ page }: PublicDocsProps) {

  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState<number>(page);

  const skip = (currentPage - 1) * PAGE_SIZE;

  const { data, error, isLoading } = useSWR(
    ["van-ban", skip, PAGE_SIZE],
    ([, s, size]) => getDocuments(s, size),
    { revalidateOnFocus: false, shouldRetryOnError: false }
  );
  const router = useRouter();

  const safeFormatDate = (value: string | null | undefined) => {
    if (!value) return "-";
    const d = new Date(value);
    return isNaN(d.getTime()) ? "-" : format(d, "dd/MM/yyyy");
  };

  const totalItems = data?.total ?? 0;
  const size = data?.size ?? PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(totalItems / size));
  const startIndex = (currentPage - 1) * size;

  useEffect(() => {
    // Avoid clamping to 1 before data is loaded, which would reset page unexpectedly
    if (isLoading || !data) return;
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [isLoading, data, currentPage, totalPages]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    router.push(`/danh-sach-van-ban-cong-khai?trang=${newPage}`);
  };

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
            <TableHead>Tiêu đề</TableHead>
            <TableHead>Ngày ban hành</TableHead>
            <TableHead>Cơ quan ban hành</TableHead>
            <TableHead>Loại văn bản</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8">
                Đang tải dữ liệu...
              </TableCell>
            </TableRow>
          ) : error ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8 text-red-600">
                Có lỗi xảy ra, vui lòng thử lại sau.
              </TableCell>
            </TableRow>
          ) : (data?.cac_van_ban?.length ?? 0) === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8">
                Không có dữ liệu
              </TableCell>
            </TableRow>
          ) : (
            data!.cac_van_ban.map((item, idx) => (
              <TableRow
                key={item.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => {
                  router.push(
                    `/danh-sach-van-ban-cong-khai/xem-chi-tiet/${item.id}`
                  );
                }}
              >
                <TableCell className="font-medium text-center py-3">
                  {startIndex + idx + 1}
                </TableCell>
                <TableCell className="py-3">{item.ma_van_ban ?? "-"}</TableCell>
                <TableCell className="py-3">
                  <p className="line-clamp-3 whitespace-normal">
                    {item.tieu_de ?? "-"}
                  </p>
                </TableCell>
                <TableCell className="py-3">
                  {safeFormatDate(item.ngay_ban_hanh)}
                </TableCell>
                <TableCell className="py-3">
                  {item.co_quan?.ten_co_quan ?? "-"}
                </TableCell>
                <TableCell className="py-3">
                  {item.loai_van_ban ?? "-"}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* pagination */}
      {totalPages > 1 && (
        <div className="mt-4 flex justify-center p-4">
          <PaginationControl
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </>
  );
}
