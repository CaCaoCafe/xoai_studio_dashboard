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
import UserDetailDialog from "./user-detail-dialog";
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
import { Loader2, PanelLeftOpen, PanelRightOpen, Plus, Sidebar } from "lucide-react";
import { Input } from "@/components/ui/input";
import useSWR from "swr";
import { getAllUsers, NguoiDung } from "@/lib/data/nguoi-dung";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { createAgency } from "@/lib/data/co-quan";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-message";
import { useAgencies } from "@/hooks/use-agencies";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";

export type User = {
  ten: string;
  quyen_han: string;
  phong_ban: string;
  co_quan: string;
  chuc_vu?: string;
  ngay_sinh: string;
  so_dien_thoai: string;
  thoi_gian_cong_tac: string;
  gioi_tinh?: string;
  dia_chi?: string;
  tinh_thanh?: string;
  phuong_xa?: string;
};

interface ProjectsManagerPageProps {
  page: number;
}

export default function ProjectsManagerPage({
  page,
}: ProjectsManagerPageProps) {
  const PAGE_SIZE = 10;
  const router = useRouter();
  const { toggleRightSidebar, rightState} = useSidebar();
  const isMobile = useIsMobile();

  const [currentPage, setCurrentPage] = useState(page);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<NguoiDung | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isCreateAgencyOpen, setIsCreateAgencyOpen] = useState(false);

  // Agencies cache (shared via SWR)
  const { agencies, refresh: refreshAgencies } = useAgencies();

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
    router.push(`/quan-ly-du-an?trang=${newPage}`);
  };

  // Validation schema for create agency
  const createAgencySchema = z.object({
    ten_co_quan: z
      .string()
      .min(1, "Vui lòng nhập tên cơ quan")
      .max(100, "Tên cơ quan tối đa 100 ký tự")
      .transform((s) => s.trim()),
  });

  type CreateAgencyValues = z.infer<typeof createAgencySchema>;

  const agencyForm = useForm<CreateAgencyValues>({
    resolver: zodResolver(createAgencySchema),
    defaultValues: { ten_co_quan: "" },
  });
  const [creatingAgency, setCreatingAgency] = useState(false);

  const handleCreateAgency = async (values: CreateAgencyValues) => {
    setCreatingAgency(true);
    try {
      const payload = {
        ten_co_quan: values.ten_co_quan.trim(),
      };
      await createAgency(payload);
      toast.success("Tạo cơ quan thành công");

      await refreshAgencies();
      setIsCreateAgencyOpen(false);
      agencyForm.reset();
    } catch (err: any) {
      console.log(err);
      const message = getErrorMessage(
        err.response.data.detail || "Có lỗi xảy ra, vui lòng thử lại."
      );
      toast.error(message);
    } finally {
      setCreatingAgency(false);
    }
  };

  return (
    <>
      <SitebarHeader showTrigger={false}>
        <div className="grid grid-cols-1 gap-1 w-full">
          <div className="flex w-full items-center justify-between">
            <div className="flex">
              <SidebarTrigger className="mr-2"/>
              <h1 className="text-xl font-medium">Quản lý dự án</h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button
                size={isMobile ? "icon" : "default"}
                onClick={() => setIsCreateAgencyOpen(true)}
              >
                <Plus />
                {!isMobile && "Thêm dự án mới"}
              </Button>

              <Button
                size="icon"
                variant="outline"
                className="border-[#0000003B] shadow-sm"
                onClick={() => toggleRightSidebar()}
              >
                {rightState == "collapsed" ? <PanelRightOpen /> : <PanelLeftOpen />}
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline">Ngày cập nhật</Button>
            <Button variant="outline">Người tạo</Button>
          </div>
        </div>
      </SitebarHeader>

      <Table>
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[60px] text-center">STT</TableHead>
            <TableHead>Tên</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Quyền hạn</TableHead>
            <TableHead>Cơ Quan</TableHead>
            <TableHead>Chức vụ</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && (
            <TableRow>
              <TableCell
                colSpan={6}
                className="text-center py-6 text-muted-foreground"
              >
                Đang tải...
              </TableCell>
            </TableRow>
          )}
          {error && (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-6 text-red-500">
                {getErrorMessage(
                  (error as any)?.response?.data?.detail ||
                    "Có lỗi xảy ra, vui lòng thử lại."
                )}
              </TableCell>
            </TableRow>
          )}
          {!isLoading && !error && data?.nguoi_dung?.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-6">
                Không có dữ liệu
              </TableCell>
            </TableRow>
          )}
          {data?.nguoi_dung?.map((nguoi, idx) => {
            const rowIndex = startIndex + idx + 1;
            return (
              <TableRow
                key={nguoi.id}
                className="hover:bg-muted/50"
                onClick={() => {
                  setSelectedIndex(idx);
                  setSelectedUser({
                    ...nguoi,
                  });
                  setDetailOpen(true);
                }}
              >
                <TableCell className="text-center">{rowIndex}</TableCell>
                <TableCell>{nguoi.ten || "-"}</TableCell>
                <TableCell>{nguoi.email || "-"}</TableCell>
                <TableCell>-</TableCell>
                <TableCell>{nguoi.co_quan?.ten_co_quan || "-"}</TableCell>
                <TableCell>{nguoi.chuc_vu || "-"}</TableCell>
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

      {/* Detail dialog */}
      <UserDetailDialog
        open={detailOpen}
        onOpenChange={(open) => {
          if (!open) setSelectedIndex(null);
          setDetailOpen(open);
        }}
        user={selectedUser}
        onSave={(updated) => {
          setSelectedUser(updated);
          setDetailOpen(false);
          mutate();
        }}
        onDelete={() => {
          setSelectedUser(null);
          setDetailOpen(false);
          mutate();
        }}
      />

      {/* Create Project Dialog */}
      <Dialog
        open={isCreateAgencyOpen}
        onOpenChange={(open) => {
          setIsCreateAgencyOpen(open);
          if (!open) agencyForm.reset();
        }}
      >
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Thêm dự án mới
            </DialogTitle>
            <DialogDescription className="hidden">
              Nhập thông tin để tạo mới dự án trong hệ thống.
            </DialogDescription>
          </DialogHeader>

          <Form {...agencyForm}>
            <form
              onSubmit={agencyForm.handleSubmit(handleCreateAgency)}
              className="space-y-6"
            >
              <FormField
                control={agencyForm.control}
                name="ten_co_quan"
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormControl>
                      <Input
                        placeholder="Tên dự án"
                        className="h-14 rounded"
                        disabled={creatingAgency}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter className="pt-2">
                <Button type="submit" disabled={creatingAgency}>
                  {creatingAgency && <Loader2 className="animate-spin" />}
                  {creatingAgency ? "Đang Xử lý..." : "Thêm mới"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
