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
import { NguoiDung } from "@/lib/data/nguoi-dung";
import { useEffect, useState } from "react";
import { getAllAgencies, CoQuan } from "@/lib/data/co-quan";

interface UserDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: NguoiDung | null;
  options: {
    quyenHan: string[];
    phongBan: string[];
    coQuan: string[];
    tinhThanh: string[];
    phuongXa: string[];
    gioiTinh?: string[];
  };
  onSave: (updated: NguoiDung) => void;
}

export default function UserDetailDialog({
  open,
  onOpenChange,
  user,
  options,
  onSave,
}: UserDetailDialogProps) {
  const initials = getInitials(user?.ten || "");
  const [isEditing, setIsEditing] = React.useState(false);
  const [form, setForm] = React.useState<NguoiDung | null>(user ?? null);
  const genderOptions =
    options.gioiTinh && options.gioiTinh.length > 0
      ? options.gioiTinh
      : ["Nam", "Nữ"];

  React.useEffect(() => {
    setForm(user ?? null);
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

  const update = (patch: Partial<NguoiDung>) => {
    setForm((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const handleSave = () => {
    if (!form) return;
    onSave(form);
    setIsEditing(false);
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

        <div className="grid grid-cols-1 gap-x-10 px-6 pb-2 sm:grid-cols-2">
          <EditableField
            editing={isEditing}
            label="Họ tên"
            renderView={form?.ten}
            renderEdit={
              <Input
                value={form?.ten || ""}
                onChange={(e) => update({ ten: e.target.value })}
              />
            }
          />
          <EditableField
            editing={isEditing}
            label="Giới tính"
            renderView={form?.gioi_tinh}
            renderEdit={
              <Select
                value={form?.gioi_tinh || ""}
                onValueChange={(v) => update({ gioi_tinh: v })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Chọn giới tính" />
                </SelectTrigger>
                <SelectContent>
                  {genderOptions.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            }
          />

          <EditableField
            editing={isEditing}
            label="Chức vụ"
            renderView={form?.chuc_vu}
            renderEdit={
              <Input
                value={form?.chuc_vu || ""}
                onChange={(e) => update({ chuc_vu: e.target.value })}
              />
            }
          />

          <EditableField
            editing={isEditing}
            label="Cơ quan"
            renderView={form?.co_quan_id}
            renderEdit={
              <Select
                value={form?.co_quan_id || ""}
                onValueChange={(v) => update({ co_quan_id: v })}
                disabled={loadingAgencies || agencies.length === 0}
              >
                <SelectTrigger className="w-full">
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
            }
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

          <Button
            type="button"
            disabled={!isEditing || !form}
            onClick={handleSave}
            className="rounded-full min-w-32"
          >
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

// Removed unused date helpers since dates are not edited here.
