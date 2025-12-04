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
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Plus } from "lucide-react";
import { useState } from "react";

interface ZaloCustomer {
  id: string;
  zaloName: string;
  shipToAddress: string;
  shipToSapId: string;
}

interface CreateZaloCustomerDialogProps {
  trigger?: React.ReactNode;
}

export function CreateZaloCustomerDialog({
  trigger,
}: CreateZaloCustomerDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button className="bg-[#B54F2C]">
            <Plus />
            Thêm khách hàng
          </Button>
        )}
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">Tạo khách hàng mới</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <Field>
            <FieldLabel>Tên Zalo</FieldLabel>
            <FieldContent>
              <Input placeholder="Nhập tên Zalo" className="h-10" />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Địa chỉ Ship-to</FieldLabel>
            <FieldContent>
              <Input placeholder="Nhập địa chỉ Ship-to" className="h-10" />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Ship-to SAP ID</FieldLabel>
            <FieldContent>
              <Input placeholder="Nhập Ship-to SAP ID" className="h-10" />
            </FieldContent>
          </Field>
        </div>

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

interface EditZaloCustomerDialogProps {
  customer: ZaloCustomer;
  trigger?: React.ReactNode;
}

export function EditZaloCustomerDialog({
  customer,
  trigger,
}: EditZaloCustomerDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">
            Chỉnh sửa thông tin khách hàng
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <Field>
            <FieldLabel>Tên Zalo</FieldLabel>
            <FieldContent>
              <Input
                placeholder="Nhập tên Zalo"
                className="h-10"
                defaultValue={customer.zaloName}
              />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Địa chỉ Ship-to</FieldLabel>
            <FieldContent>
              <Input
                placeholder="Nhập địa chỉ Ship-to"
                className="h-10"
                defaultValue={customer.shipToAddress}
              />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Ship-to SAP ID</FieldLabel>
            <FieldContent>
              <Input
                placeholder="Nhập Ship-to SAP ID"
                className="h-10"
                defaultValue={customer.shipToSapId}
              />
            </FieldContent>
          </Field>
        </div>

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

interface DeleteZaloCustomerDialogProps {
  id: string;
  trigger?: React.ReactNode;
}

export function DeleteZaloCustomerDialog({
  id,
  trigger,
}: DeleteZaloCustomerDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="text-destructive text-2xl">Thông báo</DialogTitle>
          <DialogDescription>
            Bạn có chắc chắn muốn xóa khách hàng Zalo này không?
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="pt-2">
          <DialogClose asChild>
            <Button variant="outline">Hủy</Button>
          </DialogClose>
          <Button variant="destructive">Xóa khách hàng</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
