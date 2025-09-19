"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogClose,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { PencilIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { NguoiDung, updateUser, deleteUser } from "@/lib/data/nguoi-dung";
import { useEffect, useState } from "react";
import { getAllAgencies, CoQuan } from "@/lib/data/co-quan";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-message";
import { useAuth } from "../../auth-provider";

interface UserDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: NguoiDung | null;
  onDelete?: (id: string) => void;
  onSave: (updated: NguoiDung) => void;
}

export default function UserDetailDialog({
  open,
  onOpenChange,
  user,
  onDelete,
  onSave,
}: UserDetailDialogProps) {
  const initials = getInitials(user?.ten || "");
  const [isEditing, setIsEditing] = React.useState(false);
  const genderOptions = ["Nam", "Nữ"];
  const { user: authUser } = useAuth();

  type FormValues = {
    ten: string;
    gioi_tinh?: string;
    chuc_vu?: string;
    co_quan_id?: string;
  };

  const form = useForm<FormValues>({
    defaultValues: {
      ten: user?.ten || "",
      gioi_tinh: user?.gioi_tinh || undefined,
      chuc_vu: user?.chuc_vu || "",
      co_quan_id: user?.co_quan_id || undefined,
    },
  });

  React.useEffect(() => {
    form.reset({
      ten: user?.ten || "",
      gioi_tinh: user?.gioi_tinh || undefined,
      chuc_vu: user?.chuc_vu || "",
      co_quan_id: user?.co_quan_id || undefined,
    });
    setIsEditing(false);
  }, [user, open]);

  // Load agencies list similar to add-new-user-dialog
  const [agencies, setAgencies] = useState<CoQuan[]>([]);
  const [loadingAgencies, setLoadingAgencies] = useState(false);

  useEffect(() => {
    let active = true;
    setLoadingAgencies(true);
    getAllAgencies()
      .then((res) => {
        if (active) setAgencies(res.items);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingAgencies(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const onSubmit = async (values: FormValues) => {
    if (!user) return;
    setSubmitting(true);
    try {
      const updated = await updateUser(user.id, {
        ten: values.ten.trim(),
        chuc_vu: values.chuc_vu || undefined,
        gioi_tinh: values.gioi_tinh || undefined,
        co_quan_id: values.co_quan_id || undefined,
      });
      toast.success("Cập nhật người dùng thành công");
      onSave(updated);
      setIsEditing(false);
    } catch (e: any) {
      const message = getErrorMessage(
        e?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại."
      );
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!user) return;

    if (authUser?.id === user.id)
      return toast.error("Không thể xóa chính bạn.");

    setDeleting(true);
    try {
      await deleteUser(user.id);
      toast.success("Xóa người dùng thành công");

      onDelete?.(user.id);
    } catch (e: any) {
      const message = getErrorMessage(
        e?.response?.data?.detail ||
          "Có lỗi xảy ra, vui lòng thử lại sau."
      );
      toast.error(message);
    } finally {
      setDeleting(false);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader className="hidden">
        <DialogTitle className="text-primary">Thông tin người dùng</DialogTitle>
        <DialogDescription className="hidden">
          Thông tin chi tiết của người dùng
        </DialogDescription>
      </DialogHeader>
      <DialogContent className="md:min-w-[60%] overflow-auto p-0 border-none [&>button:first-of-type]:text-white">
        <div className="relative h-20 w-full bg-[#993F24]" />
        <div className="-mt-16 flex flex-col items-center px-6 text-center">
          <Avatar className="h-16 w-16 ring-4 ring-background">
            <AvatarImage
              src="/images/user-account.svg"
              alt={user?.ten || "User"}
            />
            <AvatarFallback className="text-base font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <h2 className="mt-3 text-xl font-semibold">{user?.ten || "—"}</h2>
          <p className="text-sm text-muted-foreground">{user?.chuc_vu || ""}</p>
          <Separator className="mt-4" />
        </div>

        {/* Section header */}
        <div className="flex items-center justify-between px-6">
          <h3 className="text-sm font-medium">Thông tin người dùng</h3>
          <Button
            variant="outline"
            className={cn(
              "h-8 rounded-full border-[#006FFF] text-[#006FFF] hover:bg-blue-50",
              isEditing && "bg-[#e3e3e4] border-none text-[#8e8e8f]"
            )}
            onClick={() => setIsEditing((v) => !v)}
          >
            <PencilIcon />
            Sửa thông tin
          </Button>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="grid grid-cols-1 gap-x-10 px-6 pb-2 sm:grid-cols-2"
          >
            <EditableField
              editing={isEditing}
              label="Họ tên"
              renderView={user?.ten}
              renderEdit={
                <FormField
                  control={form.control}
                  name="ten"
                  rules={{ required: "Vui lòng nhập họ tên" }}
                  render={({ field }) => (
                    <FormItem className="gap-1">
                      <FormControl>
                        <Input
                          className="w-full"
                          placeholder="Họ và tên"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              }
            />

            <EditableField
              editing={isEditing}
              label="Giới tính"
              renderView={user?.gioi_tinh}
              renderEdit={
                <FormField
                  control={form.control}
                  name="gioi_tinh"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Giới tính" />
                          </SelectTrigger>
                          <SelectContent>
                            {genderOptions.map((opt) => (
                              <SelectItem key={opt} value={opt}>
                                {opt}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              }
            />

            <EditableField
              editing={isEditing}
              label="Chức vụ"
              renderView={user?.chuc_vu}
              renderEdit={
                <FormField
                  control={form.control}
                  name="chuc_vu"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          className="w-full"
                          placeholder="Chức vụ"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              }
            />

            <EditableField
              editing={isEditing}
              label="Cơ quan"
              renderView={getAgencyName(user?.co_quan_id, agencies)}
              renderEdit={
                <FormField
                  control={form.control}
                  name="co_quan_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          disabled={loadingAgencies || agencies.length === 0}
                        >
                          <SelectTrigger className="w-full whitespace-normal *:data-[slot=select-value]:text-start *:data-[slot=select-value]:break-all *:data-[slot=select-value]:![display:-webkit-box]">
                            <SelectValue
                              placeholder={
                                loadingAgencies
                                  ? "Đang tải..."
                                  : agencies.length === 0
                                  ? "Vui lòng tạo cơ quan"
                                  : "Cơ quan"
                              }
                            />
                          </SelectTrigger>
                          <SelectContent>
                            {agencies.map((a) => (
                              <SelectItem key={a.id} value={a.id}>
                                {a.ten_co_quan}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              }
            />

            <DialogFooter className="col-span-full px-0 py-4 sm:justify-end">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="border-destructive text-destructive hover:text-destructive hover:bg-destructive/10 rounded-full"
                  >
                    Xóa người dùng
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="w-[450px]">
                  <AlertDialogHeader className="flex items-center justify-center">
                    <AlertDialogTitle>Thông báo</AlertDialogTitle>
                    <AlertDialogDescription>
                      Bạn muốn xóa người dùng này?
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter className="sm:grid sm:grid-cols-2 gap-3 w-full">
                    <AlertDialogCancel className="rounded-full">
                      Quay lại
                    </AlertDialogCancel>

                    {/* <Button
                      className="bg-destructive hover:bg-destructive/70 rounded-full"
                      onClick={handleDelete}
                      disabled={deleting}
                    >
                      {deleting ? "Đang xóa..." : "Xóa"}
                    </Button> */}
                    <AlertDialogAction
                      className="bg-destructive hover:bg-destructive/70 rounded-full"
                      onClick={handleDelete}
                      disabled={deleting}
                    >
                      {deleting ? "Đang xóa..." : "Xóa"}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              <Button
                type="submit"
                disabled={!isEditing || submitting}
                className="rounded-full min-w-32"
              >
                {submitting ? "Đang lưu..." : "Lưu lại"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  value,
  className,
}: {
  label: string;
  value?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-6 border-b py-2 text-sm sm:py-3.5",
        className
      )}
    >
      <span className="font-medium text-muted-foreground">{label}:</span>
      <span className="text-right">{value || "—"}</span>
    </div>
  );
}

function EditableField({
  label,
  renderView,
  renderEdit,
  editing,
  className,
}: {
  label: string;
  renderView?: React.ReactNode | string | null;
  renderEdit: React.ReactNode;
  editing: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-6 border-b py-2 text-sm sm:py-3.5",
        className
      )}
    >
      <span className="font-medium text-muted-foreground">{label}:</span>
      <div className="max-w-[60%] w-full text-right">
        {editing ? (
          <div className="text-left">{renderEdit}</div>
        ) : (
          <span>{renderView || "—"}</span>
        )}
      </div>
    </div>
  );
}

function getInitials(name: string) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] || "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] || "" : "";
  return (first + last).toUpperCase();
}

function getAgencyName(id: string | null | undefined, agencies: CoQuan[]) {
  if (!id) return "—";
  return agencies.find((a) => a.id === id)?.ten_co_quan || id;
}

// Removed unused date helpers since dates are not edited here.
