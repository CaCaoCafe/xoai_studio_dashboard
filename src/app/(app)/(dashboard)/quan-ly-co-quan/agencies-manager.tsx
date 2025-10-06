"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { Loader2, Plus } from "lucide-react";
import { useEffect, useState } from "react";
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
import {
  CoQuan,
  createAgency,
  getAgencies,
  updateAgency,
} from "@/lib/data/co-quan";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-message";
import { useAgencies } from "@/hooks/use-agencies";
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
import { useRouter } from "next/navigation";
import useSWR from "swr";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";
import PaginationControl from "@/components/pagination-control";

interface AgenciesManagerProps {
  page: number;
}

export default function AgenciesManager({ page }: AgenciesManagerProps) {
  const PAGE_SIZE = 10;
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(page);
  const [isCreateAgencyOpen, setIsCreateAgencyOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedAgency, setSelectedAgency] = useState<CoQuan | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const { data, error, isLoading, mutate } = useSWR(
    ["qly-co-quan", currentPage, PAGE_SIZE],
    ([, page, size]) => getAgencies(page, size),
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
    router.push(`/quan-ly-co-quan?trang=${newPage}`);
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

  const detailForm = useForm<CreateAgencyValues>({
    resolver: zodResolver(createAgencySchema),
    defaultValues: { ten_co_quan: "" },
  });
  const [updatingAgency, setUpdatingAgency] = useState(false);

  useEffect(() => {
    if (selectedAgency) {
      detailForm.reset({ ten_co_quan: selectedAgency.ten_co_quan ?? "" });
    }
  }, [selectedAgency, detailForm]);

  const handleCreateAgency = async (values: CreateAgencyValues) => {
    setCreatingAgency(true);
    try {
      const payload = {
        ten_co_quan: values.ten_co_quan.trim(),
      };
      await createAgency(payload);
      toast.success("Tạo cơ quan thành công");

      await mutate();
      setIsCreateAgencyOpen(false);
      agencyForm.reset();
    } catch (err: any) {
      console.log(err);
      const message = getErrorMessage(
        err.response.data.detail || "Có lỗi xảy ra, vui lòng thử lại sau."
      );
      toast.error(message);
    } finally {
      setCreatingAgency(false);
    }
  };

  const handleUpdateAgency = async (values: CreateAgencyValues) => {
    if (!selectedAgency) return;
    setUpdatingAgency(true);
    try {
      const payload = {
        ten_co_quan: values.ten_co_quan.trim(),
      };
      await updateAgency(selectedAgency.id, payload);
      toast.success("Cập nhật cơ quan thành công");

      await mutate();
      setDetailOpen(false);
      setSelectedAgency(null);
      detailForm.reset();
    } catch (err: any) {
      console.log(err);
      const message = getErrorMessage(
        err.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại sau."
      );
      toast.error(message);
    } finally {
      setUpdatingAgency(false);
    }
  };

  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Quản lý cơ quan</h1>
          <div className="flex flex-wrap items-center gap-2 justify-end">
            <Button
              onClick={() => setIsCreateAgencyOpen(true)}
              className="rounded-full"
            >
              <Plus />
              Tạo cơ quan
            </Button>
          </div>
        </div>
      </SitebarHeader>

      <Table>
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[60px] text-center">STT</TableHead>
            <TableHead>Tên cơ quan</TableHead>
            <TableHead>Mã cơ quan</TableHead>
            <TableHead>Ngày tạo</TableHead>
            <TableHead>Ngày cập nhật</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && (
            <TableRow>
              <TableCell
                colSpan={5}
                className="text-center py-6 text-muted-foreground"
              >
                Đang tải...
              </TableCell>
            </TableRow>
          )}
          {error && (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-6 text-red-500">
                {getErrorMessage(
                  (error as any)?.response?.data?.detail ||
                    "Có lỗi xảy ra, vui lòng thử lại."
                )}
              </TableCell>
            </TableRow>
          )}
          {!isLoading && !error && data?.items?.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-6">
                Không có dữ liệu
              </TableCell>
            </TableRow>
          )}
          {data?.items?.map((item, idx) => {
            const rowIndex = startIndex + idx + 1;
            return (
              <TableRow
                key={item.id}
                className="hover:bg-muted/50"
                onClick={() => {
                  setSelectedIndex(idx);
                  setSelectedAgency({
                    ...item,
                  });
                  setDetailOpen(true);
                }}
              >
                <TableCell className="text-center">{rowIndex}</TableCell>
                <TableCell>{item.ten_co_quan || "-"}</TableCell>
                <TableCell>{item.ma_co_quan || "-"}</TableCell>
                <TableCell>
                  {format(item.ngay_tao, "dd/MM/yyyy") || "-"}
                </TableCell>
                <TableCell>
                  {format(item.ngay_cap_nhat, "dd/MM/yyyy") || "-"}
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

      {/* Agency Detail Dialog */}
      <Dialog
        open={detailOpen}
        onOpenChange={(open) => {
          setDetailOpen(open);
          if (!open) {
            setSelectedAgency(null);
            setSelectedIndex(null);
            detailForm.reset();
          }
        }}
      >
        <DialogContent
          className="sm:max-w-[480px]"
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Chi tiết cơ quan
            </DialogTitle>
            <DialogDescription className="hidden">
              Cập nhật thông tin cơ quan trong hệ thống.
            </DialogDescription>
          </DialogHeader>

          <Form {...detailForm}>
            <form
              onSubmit={detailForm.handleSubmit(handleUpdateAgency)}
              className="space-y-6"
            >
              <FormField
                control={detailForm.control}
                name="ten_co_quan"
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormControl>
                      <Input
                        placeholder="Tên cơ quan"
                        className="h-14 rounded"
                        disabled={updatingAgency}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter className="gap-2">
                {/* <DialogClose asChild>
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-full"
                    disabled={updatingAgency}
                  >
                    Hủy
                  </Button>
                </DialogClose> */}
                <Button
                  type="submit"
                  disabled={updatingAgency}
                  className="bg-primary text-white hover:bg-primary/90 rounded-full"
                >
                  {updatingAgency && <Loader2 className="animate-spin" />}
                  {updatingAgency ? "Đang xử lý..." : "Lưu thay đổi"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
