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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

interface Product {
  id: string;
  name: string;
  sapId: string;
  unit: string;
  priceVnd: string;
}

interface CreateProductDialogProps {
  trigger?: React.ReactNode;
}

export function CreateProductDialog({ trigger }: CreateProductDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button className="bg-[#B54F2C]">
            <Plus />
            Tạo sản phẩm
          </Button>
        )}
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">Tạo sản phẩm</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <Field>
            <FieldLabel>Tên sản phẩm</FieldLabel>
            <FieldContent>
              <Input placeholder="Nhập tên sản phẩm" className="h-10" />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Sản phẩm SAP ID</FieldLabel>
            <FieldContent>
              <Input placeholder="Nhập sản phẩm SAP ID" className="h-10" />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Đơn vị</FieldLabel>
            <FieldContent>
              <Input placeholder="Nhập đơn vị" className="h-10" />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Giá tiền (VND)</FieldLabel>
            <FieldContent>
              <InputGroup className="h-10">
                <InputGroupInput placeholder="Nhập giá tiền" className="h-10" />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>VND</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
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

interface EditProductDialogProps {
  product: Product;
  trigger?: React.ReactNode;
}

export function EditProductDialog({
  product,
  trigger,
}: EditProductDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">Chỉnh sửa sản phẩm</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <Field>
            <FieldLabel>Tên sản phẩm</FieldLabel>
            <FieldContent>
              <Input
                placeholder="Nhập tên sản phẩm"
                className="h-10"
                defaultValue={product.name}
              />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Sản phẩm SAP ID</FieldLabel>
            <FieldContent>
              <Input
                placeholder="Nhập sản phẩm SAP ID"
                className="h-10"
                defaultValue={product.sapId}
              />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Đơn vị</FieldLabel>
            <FieldContent>
              <Input
                placeholder="Nhập đơn vị"
                className="h-10"
                defaultValue={product.unit}
              />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Giá tiền (VND)</FieldLabel>
            <FieldContent>
              <InputGroup className="h-10">
                <InputGroupInput
                  placeholder="Nhập giá tiền"
                  className="h-10"
                  defaultValue={product.priceVnd}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>VND</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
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

interface DeleteProductDialogProps {
  id: string;
  trigger?: React.ReactNode;
}

export function DeleteProductDialog({ id, trigger }: DeleteProductDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="text-destructive text-2xl">
            Thông báo
          </DialogTitle>
          <DialogDescription>
            Bạn có chắc chắn muốn xóa sản phẩm này không?
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="pt-2">
          <DialogClose asChild>
            <Button variant="outline">Hủy</Button>
          </DialogClose>
          <Button variant="destructive">Xóa sản phẩm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
