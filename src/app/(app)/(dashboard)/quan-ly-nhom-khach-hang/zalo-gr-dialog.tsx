"use client";

import { Button } from "@/components/ui/button";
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
import { ZaloGr } from "@/lib/mock_data/mock_zalo_gr";
import { Plus } from "lucide-react";
import { useState } from "react";

interface CreateZaloGrDialogProps {
  trigger?: React.ReactNode;
}

export function CreateZaloGrDialog({ trigger }: CreateZaloGrDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button className="bg-[#B54F2C]">
            <Plus />
            Tạo nhóm Zalo
          </Button>
        )}
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">
            Tạo nhóm khách hàng Zalo
          </DialogTitle>
        </DialogHeader>

        <Input placeholder="Nhóm khách hàng Zalo" className="h-12" />

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Hủy bỏ</Button>
          </DialogClose>
          <Button className="bg-[#B54F2C]">Tạo mới</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

interface EditZaloGrDialogProps {
  zaloGr: ZaloGr;
  trigger?: React.ReactNode;
}

export function EditZaloGrDialog({ zaloGr, trigger }: EditZaloGrDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">
            Chỉnh sửa nhóm khách hàng Zalo
          </DialogTitle>
        </DialogHeader>

        <Input
          placeholder="Nhóm khách hàng Zalo"
          className="h-12"
          defaultValue={zaloGr.name}
        />

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Hủy bỏ</Button>
          </DialogClose>
          <Button className="bg-[#B54F2C]">Lưu chỉnh sửa</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

interface DeleteZaloGrDialogProps {
  id: string;
  trigger?: React.ReactNode;
}

export function DeleteZaloGrDialog({ id, trigger }: DeleteZaloGrDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="text-destructive text-2xl">Thông báo</DialogTitle>
          <DialogDescription>
            Bạn có chắc chắn muốn xóa nhóm khách hàng Zalo này không?
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="pt-2">
          <DialogClose asChild>
            <Button variant="outline">Hủy</Button>
          </DialogClose>
          <Button variant="destructive">Xóa nhóm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
