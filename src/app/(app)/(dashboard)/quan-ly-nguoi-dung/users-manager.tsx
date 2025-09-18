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
import AddNewUserDialog from "./add-new-user-dialog";
import UserDetailDialog from "./user-detail-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { Loader2, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import useSWR from "swr";
import { getAllUsers } from "@/lib/data/nguoi-dung";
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

interface UsersManagerPageProps {
  page: number;
}

export default function UsersManagerPage({ page }: UsersManagerPageProps) {
  const PAGE_SIZE = 20;
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(page);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const [isCreateAgencyOpen, setIsCreateAgencyOpen] = useState(false);
  const [isCreateDepartmentOpen, setIsCreateDepartmentOpen] = useState(false);
  const [departmentName, setDepartmentName] = useState("");

  const { data, error, isLoading } = useSWR(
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
    router.push(`/quan-ly-nguoi-dung?trang=${newPage}`);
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
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Quản lý người dùng</h1>
          <div className="flex flex-wrap items-center gap-2">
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
                <DropdownMenuItem onClick={() => setIsCreateAgencyOpen(true)}>
                  <Plus className="text-primary" /> Tạo cơ quan
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => setIsCreateDepartmentOpen(true)}
                >
                  <Plus className="text-primary" /> Tạo phòng ban
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <AddNewUserDialog />
          </div>
        </div>
      </SitebarHeader>

      <Table>
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[60px] text-center">STT</TableHead>
            <TableHead>Tên</TableHead>
            <TableHead>Quyền hạn</TableHead>
            <TableHead>Cơ Quan</TableHead>
            <TableHead>Phòng Ban</TableHead>
            <TableHead>Chức vụ</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Số điện thoại</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && (
            <TableRow>
              <TableCell
                colSpan={8}
                className="text-center py-6 text-muted-foreground"
              >
                Đang tải...
              </TableCell>
            </TableRow>
          )}
          {error && (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-6 text-red-500">
                Có lỗi xảy ra, vui lòng thử lại sau.
              </TableCell>
            </TableRow>
          )}
          {!isLoading && !error && data?.nguoi_dung?.length === 0 && (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-6">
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
                // onClick handler kept for future detail dialog when API shape is integrated
                onClick={() => {
                  // Placeholder: adapt UserDetailDialog later if needed
                  setSelectedIndex(idx);
                  setSelectedUser({
                    ten: nguoi.ten,
                    quyen_han: "-",
                    phong_ban: "-",
                    co_quan: nguoi.co_quan_id || "-",
                    ngay_sinh: "-",
                    so_dien_thoai: "-",
                    thoi_gian_cong_tac: nguoi.thoi_gian_tao,
                  });
                  setDetailOpen(true);
                }}
              >
                <TableCell className="font-medium text-center">
                  {rowIndex}
                </TableCell>
                <TableCell>{nguoi.ten || "-"}</TableCell>
                <TableCell>-</TableCell>
                <TableCell>{nguoi.co_quan_id || "-"}</TableCell>
                <TableCell>-</TableCell>
                <TableCell>{nguoi.chuc_vu || "-"}</TableCell>
                <TableCell>{nguoi.email || "-"}</TableCell>
                <TableCell>-</TableCell>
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

      {/* Detail dialog currently kept but without dynamic list-based options */}
      <UserDetailDialog
        open={detailOpen}
        onOpenChange={(open) => {
          if (!open) setSelectedIndex(null);
          setDetailOpen(open);
        }}
        user={selectedUser}
        options={{
          quyenHan: [],
          phongBan: [],
          coQuan: [],
          tinhThanh: ["Thanh Hóa", "Hà Nội", "TP. Hồ Chí Minh"],
          phuongXa: [
            "Phường Điện Biên Phủ",
            "Phường Tràng Tiền",
            "Xã Đa Phước",
          ],
        }}
        onSave={() => {
          // Saving disabled until full integration with API mutation implemented
          setDetailOpen(false);
        }}
      />

      {/* Create Agency Dialog */}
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
              Tạo cơ quan
            </DialogTitle>
            <DialogDescription className="hidden">
              Nhập thông tin để tạo mới cơ quan trong hệ thống.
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
                        placeholder="Tên cơ quan"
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
                <Button
                  type="submit"
                  disabled={creatingAgency}
                  className="bg-primary text-white hover:bg-primary/90 rounded-full"
                >
                  {creatingAgency && <Loader2 className="animate-spin" />}
                  {creatingAgency ? "Đang tạo..." : "Tạo cơ quan"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Create Department Dialog */}
      <Dialog
        open={isCreateDepartmentOpen}
        onOpenChange={setIsCreateDepartmentOpen}
      >
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Tạo phòng ban
            </DialogTitle>
            <DialogDescription className="hidden">
              Nhập tên phòng ban để tạo mới trong hệ thống.
            </DialogDescription>
          </DialogHeader>

          <Input
            placeholder="Tên phòng ban"
            className="h-14 rounded"
            value={departmentName}
            onChange={(e) => setDepartmentName(e.target.value)}
          />

          <DialogFooter>
            <DialogClose asChild>
              <Button
                className="bg-primary text-white hover:bg-primary/90 rounded-full"
                onClick={() => {
                  setIsCreateAgencyOpen(false);
                  setDepartmentName("");
                }}
              >
                Tạo phòng ban
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
