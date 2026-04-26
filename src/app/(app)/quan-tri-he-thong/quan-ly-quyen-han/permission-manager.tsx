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
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";

interface PermissionManagerPageProps {
  page: number;
}

export default function PermissionManagerPage({
  page,
}: PermissionManagerPageProps) {
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState(page);
  const router = useRouter();

  const [isCreatePermOpen, setIsCreatePermOpen] = useState(false);
  // shadcn form schema & setup
  const createPermSchema = z.object({
    ten: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập tên quyền")
      .max(100, "Tên quyền tối đa 100 ký tự"),
    mo_ta: z
      .string()
      .trim()
      .max(150, "Mô tả tối đa 150 ký tự")
      .optional()
      .or(z.literal("")),
  });
  type CreatePermValues = z.infer<typeof createPermSchema>;
  const permForm = useForm<CreatePermValues>({
    resolver: zodResolver(createPermSchema),
    defaultValues: { ten: "", mo_ta: "" },
  });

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
    router.push(`/quan-tri-he-thong/quan-ly-quyen-han?trang=${newPage}`);
  };

  const handleCreatePerm = async (values: CreatePermValues) => {
    const ten = values.ten.trim();
    const mo_ta = values.mo_ta?.toString().trim();
    try {
      await createPermission({ ten, mo_ta: mo_ta ? mo_ta : undefined });
      toast.success("Tạo quyền thành công");
      setIsCreatePermOpen(false);
      permForm.reset();
      await mutate();
    } catch (err: any) {
      const message = getErrorMessage(
        err?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại."
      );
      toast.error(message);
    }
  };
  return (
    <div className="flex flex-col flex-1 bg-background rounded-t-xl">
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Danh sách quyền hạn</h1>
          {/* <Button
            onClick={() => setIsCreatePermOpen(true)}
            className="rounded-full"
          >
            <Plus />
            Tạo quyền
          </Button> */}
        </div>
      </SitebarHeader>

      {/* Create Perm Dialog */}
      <Dialog
        open={isCreatePermOpen}
        onOpenChange={(open) => {
          setIsCreatePermOpen(open);
          if (!open) permForm.reset();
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

          <Form {...permForm}>
            <form
              onSubmit={permForm.handleSubmit(handleCreatePerm)}
              className="space-y-6"
            >
              <FormField
                control={permForm.control}
                name="ten"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="Tên quyền"
                        className="h-12 rounded border-[#0000003B]"
                        disabled={permForm.formState.isSubmitting}
                        maxLength={100}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={permForm.control}
                name="mo_ta"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="Mô tả"
                        className="h-12 rounded border-[#0000003B]"
                        disabled={permForm.formState.isSubmitting}
                        maxLength={150}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button
                  type="submit"
                  className="bg-primary text-white hover:bg-primary/90 rounded-full"
                  disabled={permForm.formState.isSubmitting}
                >
                  {permForm.formState.isSubmitting && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {permForm.formState.isSubmitting
                    ? "Đang tạo..."
                    : "Tạo quyền"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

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
            <TableHead>Tên quyền hạn</TableHead>
            <TableHead>Mô tả quyền hạn</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && (
            <TableRow>
              <TableCell
                colSpan={3}
                className="text-center py-6 hover:bg-background text-muted-foreground"
              >
                Đang tải...
              </TableCell>
            </TableRow>
          )}
          {error && (
            <TableRow>
              <TableCell colSpan={3} className="text-center py-6 hover:bg-background text-red-500">
                Có lỗi xảy ra, vui lòng thử lại sau.
              </TableCell>
            </TableRow>
          )}
          {!isLoading && !error && (data?.items?.length ?? 0) === 0 && (
            <TableRow>
              <TableCell colSpan={3} className="text-center py-6 hover:bg-background">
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
                <TableCell className="text-center font-medium">
                  {rowIndex}
                </TableCell>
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
