"use client";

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
import type { User } from "./users-manager";
import { Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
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

interface UserDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: User | null;
}

export default function UserDetailDialog({
  open,
  onOpenChange,
  user,
}: UserDetailDialogProps) {
  const initials = getInitials(user?.ten || "");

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
          <p className="text-sm text-muted-foreground">
            {user?.quyen_han || ""}
          </p>
          <Separator className="mt-4" />
        </div>

        {/* Section header */}
        <div className="flex items-center justify-between px-6">
          <h3 className="text-sm font-medium">Thông tin người dùng</h3>
          <Button
            variant="outline"
            className="h-8 rounded-full border-[#006FFF] text-[#006FFF] hover:bg-blue-50"
          >
            <Pencil />
            Sửa thông tin
          </Button>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-1 gap-x-10 px-6 pb-2 sm:grid-cols-2">
          <Field label="Giới tính" value={undefined} />
          <Field label="Địa chỉ" value={undefined} />
          <Field label="Ngày sinh" value={user?.ngay_sinh} />
          <Field label="Quản trị viên" value={user?.quyen_han} />
          <Field label="Số điện thoại" value={user?.so_dien_thoai} />
          <Field label="Phòng ban" value={user?.phong_ban} />
          <Field label="Tỉnh/Thành Phố" value={undefined} />
          <Field label="Cơ Quan" value={user?.co_quan} />
          <Field
            label="Phường/Xã"
            value={undefined}
            className="border-b sm:border-none"
          />
          <Field
            label="Thời gian công tác"
            value={user?.thoi_gian_cong_tac}
            className="border-none"
          />
        </div>

        <DialogFooter className="px-6 pb-4 sm:justify-end">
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
                <AlertDialogAction className="bg-destructive hover:bg-destructive/70 rounded-full">
                  Xóa
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <Button type="button" disabled className="rounded-full min-w-32">
            Lưu lại
          </Button>
        </DialogFooter>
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

function getInitials(name: string) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] || "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] || "" : "";
  return (first + last).toUpperCase();
}
