"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useEffect, useMemo, useState } from "react";
import PaginationControl from "@/components/pagination-control";
import FeedbackDetailDialog from "./feedback-detail-dialog";
import { format } from "date-fns";
import useSWR from "swr";
import { getFeedbacks, type PhanHoiSoTay } from "@/lib/data/phan-hoi";
import { useRouter } from "next/navigation";

// Local shape for displaying feedback detail dialog
type FeedbackDetail = {
  id: string;
  createdAt: string; // ISO string
  content: string;
  user: { ten: string; co_quan?: string; chuc_vu?: string };
};

interface FeedbackPageProps {
  page: number;
}

export default function FeedbackPage({ page }: FeedbackPageProps) {
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState(page);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedFeedback, setSelectedFeedback] =
    useState<FeedbackDetail | null>(null);
  const router = useRouter();

  const { data, error, isLoading } = useSWR(
    ["phan-hoi-so-tay", currentPage, PAGE_SIZE],
    ([, p, size]) => getFeedbacks(p, size),
    { revalidateOnFocus: false, shouldRetryOnError: false }
  );

  const totalItems = data?.total ?? 0;
  const size = data?.size ?? PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(totalItems / size));
  const startIndex = (currentPage - 1) * size;

  // normalize API items for UI
  const displayItems: FeedbackDetail[] = useMemo(() => {
    const items = data?.items ?? [];
    return items.map((it: PhanHoiSoTay) => ({
      id: it.id,
      createdAt: it.thoi_gian_phan_hoi,
      content: it.noi_dung,
      user: {
        // API currently returns only nguoi_dung_id or nguoi_phan_hoi_id.
        // Show it in the Họ tên column per requirement.
        ten: (it as any).nguoi_dung_id || it.nguoi_phan_hoi_id || "",
        co_quan: undefined,
        chuc_vu: undefined,
      },
    }));
  }, [data?.items]);

  // clamp current page if it exceeds totalPages when list shrinks
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    router.push(`/phan-hoi?trang=${newPage}`);
  };

  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium line-clamp-1">
            Phản hồi của người dùng
          </h1>
        </div>
      </SitebarHeader>
      {/* Table */}
      <Table>
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[60px] text-center">STT</TableHead>
            <TableHead>Họ tên</TableHead>
            <TableHead>Cơ quan</TableHead>
            <TableHead>Chức vụ</TableHead>
            <TableHead>Ngày tạo</TableHead>
            <TableHead>Nội dung phản hồi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && (
            <TableRow>
              <TableCell
                colSpan={7}
                className="text-center py-8 text-muted-foreground"
              >
                Đang tải...
              </TableCell>
            </TableRow>
          )}
          {error && (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-8 text-red-500">
                Có lỗi xảy ra, vui lòng thử lại sau.
              </TableCell>
            </TableRow>
          )}
          {!isLoading && !error && displayItems.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-8">
                Không có phản hồi.
              </TableCell>
            </TableRow>
          ) : (
            displayItems.map((item, idx) => (
              <TableRow
                key={item.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => {
                  setSelectedFeedback(item);
                  setDetailOpen(true);
                }}
              >
                <TableCell className="font-medium text-center py-3">
                  {startIndex + idx + 1}
                </TableCell>
                <TableCell className="py-3">{item.user.ten}</TableCell>
                <TableCell className="py-3">-</TableCell>
                <TableCell className="py-3">-</TableCell>
                <TableCell className="py-3">
                  {item.createdAt
                    ? format(new Date(item.createdAt), "dd/MM/yyyy")
                    : "-"}
                </TableCell>
                <TableCell className="whitespace-normal py-3">
                  <span className="line-clamp-2">{item.content}</span>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* pagination */}
      {totalPages > 1 && (
        <div className="mt-4 flex justify-center p-6">
          <PaginationControl
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}

      {/* detail dialog */}
      <FeedbackDetailDialog
        open={detailOpen}
        onOpenChange={setDetailOpen}
        feedback={
          selectedFeedback || {
            id: "",
            createdAt: new Date().toISOString(),
            content: "",
            user: { ten: "", co_quan: "-", chuc_vu: "-" },
          }
        }
      />
    </>
  );
}
