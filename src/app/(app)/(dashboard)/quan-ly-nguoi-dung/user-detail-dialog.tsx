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
import type { User } from "./users-manager";
import { Pencil, PencilIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { DatePicker } from "@/components/ui/date-picker";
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

interface UserDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: User | null;
  options: {
    quyenHan: string[];
    phongBan: string[];
    coQuan: string[];
    tinhThanh: string[];
    phuongXa: string[];
    gioiTinh?: string[];
  };
  onSave: (updated: User) => void;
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
  const [form, setForm] = React.useState<User | null>(user ?? null);
  const genderOptions =
    options.gioiTinh && options.gioiTinh.length > 0
      ? options.gioiTinh
      : ["Nam", "Nữ"];

  React.useEffect(() => {
    setForm(user ?? null);
    setIsEditing(false);
  }, [user, open]);

  const update = (patch: Partial<User>) => {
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

        {/* Details grid */}
        <div className="grid grid-cols-1 gap-x-10 px-6 pb-2 sm:grid-cols-2">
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
            label="Địa chỉ"
            renderView={form?.dia_chi}
            renderEdit={
              <Input
                value={form?.dia_chi || ""}
                onChange={(e) => update({ dia_chi: e.target.value })}
              />
            }
          />
          <EditableField
            editing={isEditing}
            label="Ngày sinh"
            renderView={form?.ngay_sinh}
            renderEdit={
              <DatePicker
                className="w-full"
                value={stringToDate(form?.ngay_sinh)}
                onChange={(d) => update({ ngay_sinh: dateToString(d) })}
                placeholder="Chọn ngày sinh"
              />
            }
          />
          <EditableField
            editing={isEditing}
            label="Quản trị viên"
            renderView={form?.quyen_han}
            renderEdit={
              <Select
                value={form?.quyen_han || ""}
                onValueChange={(v) => update({ quyen_han: v })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Chọn quyền hạn" />
                </SelectTrigger>
                <SelectContent>
                  {options.quyenHan.map((opt) => (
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
            label="Số điện thoại"
            renderView={form?.so_dien_thoai}
            renderEdit={
              <Input
                value={form?.so_dien_thoai || ""}
                onChange={(e) => update({ so_dien_thoai: e.target.value })}
              />
            }
          />
          <EditableField
            editing={isEditing}
            label="Phòng ban"
            renderView={form?.phong_ban}
            renderEdit={
              <Select
                value={form?.phong_ban || ""}
                onValueChange={(v) => update({ phong_ban: v })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Chọn phòng ban" />
                </SelectTrigger>
                <SelectContent>
                  {options.phongBan.map((opt) => (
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
            label="Tỉnh/Thành Phố"
            renderView={form?.tinh_thanh}
            renderEdit={
              <Select
                value={form?.tinh_thanh || ""}
                onValueChange={(v) => update({ tinh_thanh: v })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Chọn Tỉnh/Thành" />
                </SelectTrigger>
                <SelectContent>
                  {options.tinhThanh.map((opt) => (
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
            label="Cơ Quan"
            renderView={form?.co_quan}
            renderEdit={
              <Select
                value={form?.co_quan || ""}
                onValueChange={(v) => update({ co_quan: v })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Chọn cơ quan" />
                </SelectTrigger>
                <SelectContent>
                  {options.coQuan.map((opt) => (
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
            label="Phường/Xã"
            renderView={form?.phuong_xa}
            renderEdit={
              <Select
                value={form?.phuong_xa || ""}
                onValueChange={(v) => update({ phuong_xa: v })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Chọn phường/xã" />
                </SelectTrigger>
                <SelectContent>
                  {options.phuongXa.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            }
            className="border-b sm:border-none"
          />
          <EditableField
            editing={isEditing}
            label="Thời gian công tác"
            renderView={form?.thoi_gian_cong_tac}
            renderEdit={
              <DatePicker
                className="w-full"
                value={stringToDate(form?.thoi_gian_cong_tac)}
                onChange={(d) =>
                  update({ thoi_gian_cong_tac: dateToString(d) })
                }
                placeholder="Chọn thời gian công tác"
              />
            }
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

function toDateInputValue(d?: string) {
  if (!d) return "";
  const m = d.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return "";
  const dd = m[1].padStart(2, "0");
  const mm = m[2].padStart(2, "0");
  const yyyy = m[3];
  return `${yyyy}-${mm}-${dd}`;
}

function fromDateInputValue(v?: string) {
  if (!v) return "";
  const m = v.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return v;
  const yyyy = m[1];
  const mm = m[2];
  const dd = m[3];
  return `${dd}/${mm}/${yyyy}`;
}

function stringToDate(s?: string): Date | undefined {
  if (!s) return undefined;
  const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return undefined;
  const dd = parseInt(m[1], 10);
  const mm = parseInt(m[2], 10) - 1; // JS month 0-index
  const yyyy = parseInt(m[3], 10);
  const d = new Date(yyyy, mm, dd);
  return isNaN(d.getTime()) ? undefined : d;
}

function dateToString(d?: Date): string {
  if (!d) return "";
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}
