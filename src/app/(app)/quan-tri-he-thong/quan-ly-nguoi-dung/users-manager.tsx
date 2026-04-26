"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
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
import { Plus, Trash2 } from "lucide-react";
import useSWR from "swr";
import { deleteUser, getAllUsers } from "@/lib/data/nguoi-dung";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/lib/error-message";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "../../auth-provider";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface UsersManagerPageProps {
  page: number;
}

export default function UsersManagerPage({ page }: UsersManagerPageProps) {
  const PAGE_SIZE = 10;
  const router = useRouter();
  const { user: authUser } = useAuth();
  const [currentPage, setCurrentPage] = useState(page);
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const { data, error, isLoading, mutate } = useSWR(
    ["nguoi-dung", currentPage, PAGE_SIZE],
    ([, page, size]) => getAllUsers(page, size),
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
    router.push(`/quan-tri-he-thong/quan-ly-nguoi-dung?trang=${newPage}`);
  };

  const handleDelete = async (userId: string) => {
    if (!data || !selectedUserId || !authUser) return;

    if (authUser?.id === userId) return toast.error("Không thể xóa chính bạn.");

    setDeleting(true);
    toast.promise(deleteUser(userId), {
      loading: "Đang xử lý...",
      success: () => {
        setDeleting(false);
        setIsConfirmDeleteOpen(false);
        mutate();
        return "Xóa người dùng thành công";
      },
      error: (e) => {
        setDeleting(false);
        const message = getErrorMessage(
          e?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại sau."
        );
        return message;
      },
    });
  };

  return (
    <div className="flex flex-col flex-1 bg-background rounded-t-xl">
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Quản lý người dùng</h1>
          <div className="flex flex-wrap items-center gap-2 justify-end">
            <Button asChild>
              <Link href="/quan-tri-he-thong/quan-ly-nguoi-dung/tao-moi">
                <Plus />
                Thêm người dùng mới
              </Link>
            </Button>
          </div>
        </div>
      </SitebarHeader>

      <Table
        className={cn(
          isLoading ||
            error ||
            (data?.nguoi_dung?.length ?? 0) === 0 ||
            (data?.nguoi_dung?.length ?? 0) >= 10
            ? "h-full"
            : ""
        )}
      >
        <TableHeader className="bg-sidebar">
          <TableRow>
            <TableHead className="w-[60px] text-center">STT</TableHead>
            <TableHead>Tên</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Tác nhân</TableHead>
            <TableHead>Thời điểm tạo tài khoản</TableHead>
            <TableHead className="w-14"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && (
            <TableRow>
              <TableCell
                colSpan={6}
                className="text-center py-6 hover:bg-background text-muted-foreground"
              >
                <div className="flex items-center justify-center gap-2 w-full">
                  <Spinner />
                  Đang tải dữ liệu...
                </div>
              </TableCell>
            </TableRow>
          )}
          {error && (
            <TableRow>
              <TableCell
                colSpan={6}
                className="text-center py-6 hover:bg-background text-red-500"
              >
                {getErrorMessage(
                  (error as any)?.response?.data?.detail ||
                    "Có lỗi xảy ra, vui lòng thử lại."
                )}
              </TableCell>
            </TableRow>
          )}
          {!isLoading && !error && data?.nguoi_dung?.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={6}
                className="text-center py-6 hover:bg-background"
              >
                Không có dữ liệu
              </TableCell>
            </TableRow>
          )}
          {!isLoading &&
            !error &&
            data?.nguoi_dung?.map((nguoi, idx) => {
              const rowIndex = startIndex + idx + 1;
              return (
                <TableRow
                  key={nguoi.id}
                  className="hover:bg-muted/50 hover:cursor-pointer"
                  onClick={() => {
                    router.push(
                      `/quan-tri-he-thong/quan-ly-nguoi-dung/${nguoi.id}`
                    );
                  }}
                >
                  <TableCell className="text-center">{rowIndex}</TableCell>
                  <TableCell>{nguoi.ten || "-"}</TableCell>
                  <TableCell>{nguoi.email || "-"}</TableCell>
                  <TableCell className="whitespace-pre-wrap max-w-3xs">
                    <div className="flex flex-wrap gap-1">
                      {nguoi.tac_nhan.length > 0
                        ? nguoi.tac_nhan.map((tac) => (
                            <Badge
                              key={tac.id}
                              className="text-[#871710] bg-sidebar-accent"
                            >
                              {tac.ten}
                            </Badge>
                          ))
                        : "-"}
                    </div>
                  </TableCell>
                  <TableCell>
                    {format(new Date(nguoi.thoi_gian_tao), "dd/MM/yyyy") || "-"}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      className=""
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedUserId(nguoi.id);
                        setIsConfirmDeleteOpen(true);
                      }}
                    >
                      <Trash2 className="text-destructive" />
                    </Button>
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

      {/* Delete User Dialog */}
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
              Bạn có chắc chắn muốn xóa người dùng này không?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="pt-2">
            <DialogClose asChild>
              <Button variant="outline" disabled={deleting}>Hủy</Button>
            </DialogClose>
            <Button 
              onClick={() => selectedUserId && handleDelete(selectedUserId)} 
              disabled={deleting || !selectedUserId}
            >
              {deleting ? (
                <>
                  <Spinner />
                  Đang xử lý...
                </>
              ) : (
                <>Xóa người dùng</>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
