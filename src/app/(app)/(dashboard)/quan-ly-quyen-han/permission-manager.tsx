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
import { createPermission, getPermissions } from "@/lib/data/quyen-han";
import useSWR from "swr";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-message";

interface PermissionManagerPageProps {
  page: number;
}

export default function PermissionManagerPage({ page }: PermissionManagerPageProps) {
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState(page);
  const router = useRouter();

  const [isCreatePermOpen, setIsCreatePermOpen] = useState(false);
  const [permName, setPermName] = useState("");
  const [permDesc, setPermDesc] = useState("");
  const [creating, setCreating] = useState(false);

  const { data, error, isLoading, mutate } = useSWR(
      ["quyen-han", currentPage, PAGE_SIZE],
      ([, page, size]) => getPermissions(page, size),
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
    router.push(`/quan-ly-quyen-han?trang=${newPage}`);
  };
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
      <Dialog
        open={isCreatePermOpen}
        onOpenChange={(open) => {
          setIsCreatePermOpen(open);
          if (!open && !creating) {
            setPermName("");
            setPermDesc("");
          }
        }}
      >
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
            className="h-12 rounded border-[#0000003B]"
            value={permName}
            onChange={(e) => setPermName(e.target.value)}
            disabled={creating}
            maxLength={100}
          />

          <Input
            placeholder="Mô tả"
            className="h-12 rounded border-[#0000003B]"
            value={permDesc}
            onChange={(e) => setPermDesc(e.target.value)}
            disabled={creating}
            maxLength={255}
          />

          <DialogFooter>
            <Button
              className="bg-primary text-white hover:bg-primary/90 rounded-full"
              disabled={creating || permName.trim().length === 0}
              onClick={async () => {
                const ten = permName.trim();
                const mo_ta = permDesc.trim();
                if (ten.length === 0) return;
                setCreating(true);
                try {
                  await createPermission({ ten, mo_ta: mo_ta || undefined });
                  toast.success("Tạo quyền thành công");
                  setIsCreatePermOpen(false);
                  setPermName("");
                  setPermDesc("");
                  await mutate();
                } catch (err: any) {
                  const message = getErrorMessage(
                    err?.response?.data?.detail ||
                      "Có lỗi xảy ra khi tạo quyền, vui lòng thử lại."
                  );
                  toast.error(message);
                } finally {
                  setCreating(false);
                }
              }}
            >
              {creating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {creating ? "Đang tạo..." : "Tạo quyền"}
            </Button>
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
          {isLoading && (
            <TableRow>
              <TableCell colSpan={3} className="text-center py-6 text-muted-foreground">
                Đang tải...
              </TableCell>
            </TableRow>
          )}
          {error && (
            <TableRow>
              <TableCell colSpan={3} className="text-center py-6 text-red-500">
                Có lỗi xảy ra, vui lòng thử lại sau.
              </TableCell>
            </TableRow>
          )}
          {!isLoading && !error && (data?.items?.length ?? 0) === 0 && (
            <TableRow>
              <TableCell colSpan={3} className="text-center py-6">
                Không có dữ liệu
              </TableCell>
            </TableRow>
          )}
          {data?.items?.map((perm, idx) => {
            const size = data?.size ?? PAGE_SIZE;
            const startIndex = (currentPage - 1) * size;
            const rowIndex = startIndex + idx + 1;
            return (
              <TableRow key={perm.id}>
                <TableCell className="text-center font-medium">{rowIndex}</TableCell>
                <TableCell>{perm.ten}</TableCell>
                <TableCell className="max-w-[800px] whitespace-pre-wrap">
                  {perm.mo_ta || "-"}
                </TableCell>
              </TableRow>
            );
          })}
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
    </>
  );
}
