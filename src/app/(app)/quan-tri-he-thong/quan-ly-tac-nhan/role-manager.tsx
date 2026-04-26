"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import PaginationControl from "@/components/pagination-control";
import { useState } from "react";
import useSWR from "swr";
import { useRouter } from "next/navigation";
import { getTacNhans } from "@/lib/data/tac-nhan";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface RoleManagerPageProps {
  page: number;
}

export default function RoleManagerPage({ page }: RoleManagerPageProps) {
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState(page);
  const router = useRouter();

  const { data, error, isLoading, mutate } = useSWR(
    ["tac-nhan", currentPage, PAGE_SIZE],
    ([, page, size]) => getTacNhans(page, size),
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  const totalItems = data?.total ?? 0;
  const size = data?.size ?? PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(totalItems / size));
  const startIndex = (currentPage - 1) * size;

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    router.push(`/quan-tri-he-thong/quan-ly-tac-nhan?trang=${newPage}`);
  };
  return (
    <div className="flex flex-col flex-1 bg-background rounded-t-xl">
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Danh sách tác nhân đã tạo</h1>
          <Button asChild>
            <a href="/quan-tri-he-thong/quan-ly-tac-nhan/tao-tac-nhan">
              <Plus />
              Tạo tác nhân mới
            </a>
          </Button>
        </div>
      </SitebarHeader>

      <Table
        className={cn(
          isLoading ||
            error ||
            (data?.items?.length ?? 0) === 0 ||
            (data?.items?.length ?? 0) >= 10
            ? "h-full"
            : ""
        )}
      >
        <TableHeader className="bg-sidebar">
          <TableRow>
            <TableHead className="w-[80px] text-center">STT</TableHead>
            <TableHead>Tên tác nhân</TableHead>
            <TableHead>Mô tả tác nhân</TableHead>
            <TableHead>Quyền hạn</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && (
            <TableRow>
              <TableCell
                colSpan={4}
                className="text-center py-6 hover:bg-background text-muted-foreground"
              >
                Đang tải...
              </TableCell>
            </TableRow>
          )}
          {error && (
            <TableRow>
              <TableCell colSpan={4} className="text-center py-6 hover:bg-background text-red-500">
                Có lỗi xảy ra, vui lòng thử lại sau.
              </TableCell>
            </TableRow>
          )}
          {!isLoading && !error && (data?.items?.length ?? 0) === 0 && (
            <TableRow>
              <TableCell colSpan={4} className="text-center py-6 hover:bg-background">
                Không có dữ liệu
              </TableCell>
            </TableRow>
          )}
          {data?.items?.map((role, idx) => {
            const size = data?.size ?? PAGE_SIZE;
            const rowIndex = startIndex + idx + 1;
            return (
              <TableRow
                key={role.id}
                onClick={() =>
                  router.push(
                    `/quan-tri-he-thong/quan-ly-tac-nhan/${role.id}/chinh-sua`
                  )
                }
              >
                <TableCell className="text-center font-medium">
                  {rowIndex}
                </TableCell>
                <TableCell>{role.ten}</TableCell>
                <TableCell className="max-w-[800px] whitespace-pre-wrap">
                  {role.mo_ta || "-"}
                </TableCell>
                <TableCell className="max-w-[700px] whitespace-pre-wrap">
                  <div className="flex flex-wrap gap-1">
                    {role.quyen_han.slice(0, 5).map((q) => (
                      <Badge key={q.id} variant="secondary">
                        {q.ten}
                      </Badge>
                    ))}
                    {role.quyen_han.length > 5 && (
                      <Badge variant="secondary" className="text-xs">
                        +{role.quyen_han.length - 5}
                      </Badge>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {/* pagination */}
      <div className="flex py-6 px-5.5 justify-end">
        {totalPages > 1 && (
          <PaginationControl
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
}
