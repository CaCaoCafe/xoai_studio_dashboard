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
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import PaginationControl from "@/components/pagination-control";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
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
import {
  createTacNhan,
  getTacNhans,
  assignQuyenHantoTacNhan,
} from "@/lib/data/tac-nhan";
import { getAllPermissions, QuyenHan } from "@/lib/data/quyen-han";

interface RoleManagerPageProps {
  page: number;
}

export default function RoleManagerPage({ page }: RoleManagerPageProps) {
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState(page);
  const router = useRouter();

  const [isCreateRoleOpen, setIsCreateRoleOpen] = useState(false);
  // permissions are handled by react-hook-form field `quyen_han_ids`

  // form schema & setup
  const createRoleSchema = z.object({
    ten: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập tên tác nhân")
      .max(100, "Tên tác nhân tối đa 100 ký tự"),
    mo_ta: z
      .string()
      .trim()
      .max(150, "Mô tả tối đa 150 ký tự")
      .optional()
      .or(z.literal("")),
    quyen_han_ids: z.array(z.string()).min(1, "Vui lòng chọn ít nhất 1 quyền"),
  });
  type CreateRoleValues = z.infer<typeof createRoleSchema>;
  const roleForm = useForm<CreateRoleValues>({
    resolver: zodResolver(createRoleSchema),
    defaultValues: { ten: "", mo_ta: "", quyen_han_ids: [] },
  });

  const { data, error, isLoading, mutate } = useSWR(
    ["tac-nhan", currentPage, PAGE_SIZE],
    ([, page, size]) => getTacNhans(page, size),
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  const {
    data: allPerms,
    isLoading: isLoadingPerms,
    error: permsError,
  } = useSWR(["quyen-han", "all"], () => getAllPermissions(), {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  });

  const totalItems = data?.total ?? 0;
  const size = data?.size ?? PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(totalItems / size));
  const startIndex = (currentPage - 1) * size;

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    router.push(`/quan-ly-tac-nhan?trang=${newPage}`);
  };

  const handleCreateRole = async (values: CreateRoleValues) => {
    const ten = values.ten.trim();
    const mo_ta = values.mo_ta?.toString().trim();
    const quyen_han_ids = values.quyen_han_ids ?? [];
    try {
      const created = await createTacNhan({
        ten,
        mo_ta: mo_ta ? mo_ta : undefined,
      });
      await assignQuyenHantoTacNhan(created.id, { quyen_han_ids });
      toast.success("Tạo tác nhân thành công!");

      setIsCreateRoleOpen(false);
      roleForm.reset();
      await mutate();
    } catch (err: any) {
      const message = getErrorMessage(
        err?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại."
      );
      toast.error(message);
    }
  };
  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Danh sách tác nhân đã tạo</h1>
          <Button
            onClick={() => setIsCreateRoleOpen(true)}
            className="rounded-full"
          >
            <Plus />
            Tạo tác nhân
          </Button>
        </div>
      </SitebarHeader>

      {/* Create Role Dialog */}
      <Dialog
        open={isCreateRoleOpen}
        onOpenChange={(open) => {
          setIsCreateRoleOpen(open);
          if (!open) {
            roleForm.reset();
          }
        }}
      >
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Tạo tác nhân
            </DialogTitle>
            <DialogDescription className="hidden">
              Nhập tên tác nhân để tạo mới trong hệ thống.
            </DialogDescription>
          </DialogHeader>

          <Form {...roleForm}>
            <form
              onSubmit={roleForm.handleSubmit(handleCreateRole)}
              className="space-y-6"
            >
              <FormField
                control={roleForm.control}
                name="ten"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="Tên tác nhân"
                        className="h-12 rounded border-[#0000003B]"
                        disabled={roleForm.formState.isSubmitting}
                        maxLength={100}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={roleForm.control}
                name="mo_ta"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="Mô tả"
                        className="h-12 rounded border-[#0000003B]"
                        disabled={roleForm.formState.isSubmitting}
                        maxLength={150}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={roleForm.control}
                name="quyen_han_ids"
                render={({ field }) => (
                  <FormItem>
                    <div className="w-full rounded-md">
                      {/* Select all header */}
                      {(() => {
                        const items = allPerms?.items ?? [];
                        const allIds = items.map((p: QuyenHan) => p.id);
                        const selected = new Set(
                          (field.value ?? []) as string[]
                        );
                        const isAllSelected =
                          allIds.length > 0 &&
                          allIds.every((id: string) => selected.has(id));
                        const canToggle =
                          !isLoadingPerms && !permsError && allIds.length > 0;
                        return (
                          <div className="flex items-center justify-between pr-3.5 py-3">
                            <p className="text-sm font-semibold text-[#00000061]">
                              Các quyền đã có:
                            </p>
                            <div className="flex items-center gap-2 text-sm">
                              <span>Chọn tất cả</span>
                              <Checkbox
                                className="size-6 rounded border-[#0000003B]"
                                checked={isAllSelected}
                                onCheckedChange={(checked) => {
                                  if (!canToggle) return;
                                  if (checked === true) field.onChange(allIds);
                                  else field.onChange([]);
                                }}
                                disabled={
                                  roleForm.formState.isSubmitting || !canToggle
                                }
                              />
                            </div>
                          </div>
                        );
                      })()}
                      {/* <Separator className="px-4"/> */}
                      {/* Scrollable list */}
                      <div className="h-[260px] w-full overflow-auto">
                        {isLoadingPerms && (
                          <div className="flex h-full items-center justify-center text-muted-foreground">
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                            Đang tải quyền...
                          </div>
                        )}
                        {permsError && (
                          <div className="p-4 text-sm text-red-500">
                            Không tải được danh sách quyền.
                          </div>
                        )}
                        {!isLoadingPerms &&
                          !permsError &&
                          (allPerms?.items?.length ?? 0) === 0 && (
                            <div className="p-4 text-sm text-muted-foreground">
                              Không có quyền nào.
                            </div>
                          )}
                        {!isLoadingPerms &&
                          !permsError &&
                          (allPerms?.items ?? []).map(
                            (permission: QuyenHan) => {
                              const isChecked = (field.value ?? []).includes(
                                permission.id
                              );
                              return (
                                <div key={permission.id} className="pr-1">
                                  <div className="flex items-center justify-between py-4">
                                    <div className="text-sm">
                                      <p className="font-medium">
                                        {permission.ten}
                                      </p>
                                      <span className="text-muted-foreground">
                                        {permission.mo_ta || "-"}
                                      </span>
                                    </div>

                                    <Checkbox
                                      className="size-6 rounded border-[#0000003B]"
                                      checked={isChecked}
                                      onCheckedChange={(checked) => {
                                        const set = new Set(
                                          field.value ?? ([] as string[])
                                        );
                                        if (checked === true)
                                          set.add(permission.id);
                                        else set.delete(permission.id);
                                        field.onChange(Array.from(set));
                                      }}
                                      disabled={roleForm.formState.isSubmitting}
                                    />
                                  </div>
                                  <Separator />
                                </div>
                              );
                            }
                          )}
                      </div>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button
                  type="submit"
                  className="bg-primary text-white hover:bg-primary/90 rounded-full"
                  disabled={roleForm.formState.isSubmitting}
                >
                  {roleForm.formState.isSubmitting && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {roleForm.formState.isSubmitting
                    ? "Đang tạo..."
                    : "Tạo tác nhân"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Table className="h-full">
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[80px] text-center">STT</TableHead>
            <TableHead>Tên tác nhân</TableHead>
            <TableHead>Mô tả tác nhân</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && (
            <TableRow>
              <TableCell
                colSpan={3}
                className="text-center py-6 text-muted-foreground"
              >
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
          {data?.items?.map((role, idx) => {
            const size = data?.size ?? PAGE_SIZE;
            const rowIndex = startIndex + idx + 1;
            return (
              <TableRow key={role.id}>
                <TableCell className="text-center font-medium">
                  {rowIndex}
                </TableCell>
                <TableCell>{role.ten}</TableCell>
                <TableCell className="max-w-[800px] whitespace-pre-wrap">
                  {role.mo_ta || "-"}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {/* pagination */}
      {totalPages > 1 && (
        <div className="flex py-6 px-5.5">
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
