"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Spinner } from "@/components/ui/spinner";
import { Loader2, MoveLeft, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  getTacNhanById,
  updateTacNhan,
  assignQuyenHantoTacNhan,
  deleteTacNhan,
} from "@/lib/data/tac-nhan";
import { getAllPermissions, QuyenHan } from "@/lib/data/quyen-han";
import useSWR from "swr";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-message";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const updateRoleSchema = z.object({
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

type UpdateRoleValues = z.infer<typeof updateRoleSchema>;

interface RoleEditorProps {
  id: string;
}

export default function RoleEditor({ id }: RoleEditorProps) {
  const router = useRouter();
  const [searchPermission, setSearchPermission] = useState("");
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data, error, isLoading, mutate } = useSWR(
    ["tac-nhan", id],
    ([, id]) => getTacNhanById(id),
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

  const form = useForm<UpdateRoleValues>({
    resolver: zodResolver(updateRoleSchema),
    defaultValues: { ten: "", mo_ta: "", quyen_han_ids: [] },
  });

  // Pre-fill form when data is loaded
  useEffect(() => {
    if (data) {
      form.reset({
        ten: data.ten || "",
        mo_ta: data.mo_ta || "",
        quyen_han_ids: data.quyen_han?.map((p) => p.id) || [],
      });
    }
  }, [data, form]);

  const onSubmit = async (values: UpdateRoleValues) => {
    const ten = values.ten.trim();
    const mo_ta = values.mo_ta?.toString().trim();
    const quyen_han_ids = values.quyen_han_ids ?? [];
    try {
      await updateTacNhan(id, {
        ten,
        mo_ta: mo_ta ? mo_ta : undefined,
      });
      await assignQuyenHantoTacNhan(id, { quyen_han_ids });
      toast.success("Cập nhật tác nhân thành công!");

      await mutate();
      router.push("/quan-tri-he-thong/quan-ly-tac-nhan");
    } catch (err: any) {
      const message = getErrorMessage(
        err?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại."
      );
      toast.error(message);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteTacNhan(id);
      toast.success("Xóa tác nhân thành công!");
      router.push("/quan-tri-he-thong/quan-ly-tac-nhan");
    } catch (err: any) {
      const message = getErrorMessage(
        err?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại."
      );
      toast.error(message);
    } finally {
      setIsDeleting(false);
      setIsConfirmDeleteOpen(false);
    }
  };

  if (error) {
    return (
      <div className="h-full flex gap-2 items-center justify-center bg-background rounded-t-xl">
        <span className="text-lg">
          {getErrorMessage(
            (error as any)?.response?.data?.detail ||
              "Có lỗi xảy ra, vui lòng thử lại."
          )}
        </span>
      </div>
    );
  }

  if (isLoading || !data) {
    return (
      <div className="h-full flex gap-2 items-center justify-center bg-background rounded-t-xl">
        <Loader2 className="animate-spin" />
        <span className="text-lg">Đang tải dữ liệu...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 bg-background rounded-t-xl">
      <SitebarHeader showTrigger={false} className="border-none">
        <div className="grid grid-cols-1 gap-3 w-full">
          <div className="flex flex-col md:flex-row gap-1 w-full justify-between">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <Button variant="ghost" size="icon" asChild>
                <a href="/quan-tri-he-thong/quan-ly-tac-nhan">
                  <MoveLeft className="size-5" />
                </a>
              </Button>
              <h1 className="text-xl font-medium line-clamp-1">
                Chỉnh sửa tác nhân
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button
                variant="outline"
                className="border-primary text-primary"
                onClick={() => setIsConfirmDeleteOpen(true)}
                disabled={form.formState.isSubmitting}
              >
                Xóa tác nhân
              </Button>
              <Button
                onClick={() => {
                  form.handleSubmit(onSubmit)();
                }}
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting && <Spinner />}
                {form.formState.isSubmitting ? "Đang xử lý..." : "Lưu thay đổi"}
              </Button>
            </div>
          </div>
        </div>
      </SitebarHeader>

      {/* form */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-3xl mx-auto">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="grid grid-cols-1 gap-6"
            >
              <FormField
                control={form.control}
                name="ten"
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormLabel>Tên tác nhân</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Tên tác nhân"
                        className="rounded md:h-12 border-[#0000003B]"
                        disabled={form.formState.isSubmitting}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="mo_ta"
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormLabel>Mô tả</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Mô tả"
                        className="rounded md:h-12 border-[#0000003B]"
                        disabled={form.formState.isSubmitting}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="quyen_han_ids"
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormLabel>Quyền hạn</FormLabel>
                    <div className="w-full">
                      {/* Select all header */}
                      {(() => {
                        const items = allPerms?.items ?? [];
                        // Filter permissions based on search query
                        const filteredItems = items.filter((p: QuyenHan) => {
                          const searchLower = searchPermission
                            .toLowerCase()
                            .trim();
                          if (!searchLower) return true;
                          return (
                            p.ten.toLowerCase().includes(searchLower) ||
                            (p.mo_ta &&
                              p.mo_ta.toLowerCase().includes(searchLower))
                          );
                        });
                        const allIds = items.map((p: QuyenHan) => p.id);
                        const filteredIds = filteredItems.map(
                          (p: QuyenHan) => p.id
                        );
                        const selected = new Set(
                          (field.value ?? []) as string[]
                        );
                        const isAllSelected =
                          allIds.length > 0 &&
                          allIds.every((id: string) => selected.has(id));
                        const canToggle =
                          !isLoadingPerms && !permsError && allIds.length > 0;
                        return (
                          <div className="flex items-center justify-between py-3">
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
                                  form.formState.isSubmitting || !canToggle
                                }
                              />
                            </div>
                          </div>
                        );
                      })()}

                      {/* Search input */}
                      <div className="w-full pb-2">
                        <InputGroup className="rounded border-[#0000003B]">
                          <InputGroupInput
                            placeholder="Tìm kiếm quyền..."
                            value={searchPermission}
                            onChange={(e) => {
                              setSearchPermission(e.target.value);
                            }}
                            disabled={form.formState.isSubmitting}
                          />
                          <InputGroupAddon>
                            <Search />
                          </InputGroupAddon>
                        </InputGroup>
                      </div>

                      <div className="w-full">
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
                          (() => {
                            const items = allPerms?.items ?? [];
                            // Filter permissions based on search query
                            const filteredItems = items.filter(
                              (p: QuyenHan) => {
                                const searchLower = searchPermission
                                  .toLowerCase()
                                  .trim();
                                if (!searchLower) return true;
                                return (
                                  p.ten.toLowerCase().includes(searchLower) ||
                                  (p.mo_ta &&
                                    p.mo_ta.toLowerCase().includes(searchLower))
                                );
                              }
                            );

                            if (filteredItems.length === 0) {
                              return (
                                <div className="p-4 text-sm text-muted-foreground text-center">
                                  Không tìm thấy quyền nào phù hợp.
                                </div>
                              );
                            }

                            return filteredItems.map(
                              (permission: QuyenHan, index: number) => {
                                const isChecked = (field.value ?? []).includes(
                                  permission.id
                                );
                                return (
                                  <div key={permission.id}>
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
                                        disabled={form.formState.isSubmitting}
                                      />
                                    </div>
                                    {index < filteredItems.length - 1 && (
                                      <Separator />
                                    )}
                                  </div>
                                );
                              }
                            );
                          })()}
                      </div>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
      </div>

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
              Bạn có chắc chắn muốn xóa tác nhân này không?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="pt-2">
            <DialogClose asChild>
              <Button variant="outline">Hủy</Button>
            </DialogClose>
            <Button onClick={handleDelete} disabled={isDeleting}>
              {isDeleting ? (
                <>
                  <Spinner />
                  Đang xử lý...
                </>
              ) : (
                <>Xóa tác nhân</>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
