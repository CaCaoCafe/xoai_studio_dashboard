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
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  ClientGroup,
  createClientGroup,
  updateClientGroup,
  deleteClientGroup,
} from "@/lib/data/client-group";
import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useSWRConfig } from "swr";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/lib/error-message";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const clientGrSchema = z.object({
  client_group_name: z
    .string()
    .min(1, "Vui lòng nhập tên nhóm Zalo")
    .max(100, "Tên nhóm Zalo tối đa 100 ký tự"),
});

type ClientGrFormData = z.infer<typeof clientGrSchema>;

interface CreateClientGrDialogProps {
  trigger?: React.ReactNode;
}

export function CreateClientGrDialog({ trigger }: CreateClientGrDialogProps) {
  const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ClientGrFormData>({
    resolver: zodResolver(clientGrSchema),
    defaultValues: {
      client_group_name: "",
    },
  });

  const onSubmit = async (data: ClientGrFormData) => {
    try {
      await createClientGroup({ client_group_name: data.client_group_name });
      toast.success("Tạo nhóm Zalo thành công!");
      setOpen(false);
      reset();
      mutate((key) => Array.isArray(key) && key[0] === "client-groups");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail || "Có lỗi xảy ra khi tạo nhóm Zalo."
        )
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) reset();
      }}
    >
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

        <form onSubmit={handleSubmit(onSubmit)}>
          <Field data-invalid={!!errors.client_group_name}>
            <FieldLabel htmlFor="client_group_name">Tên nhóm Zalo</FieldLabel>
            <Input
              id="client_group_name"
              placeholder="Nhập tên nhóm Zalo"
              className="h-10"
              disabled={isSubmitting}
              aria-invalid={!!errors.client_group_name}
              {...register("client_group_name")}
            />
            <FieldError errors={[errors.client_group_name]} />
          </Field>

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={isSubmitting}>
                Hủy bỏ
              </Button>
            </DialogClose>
            <Button
              type="submit"
              className="bg-[#B54F2C]"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Spinner className="mr-2" />
                  Đang xử lý...
                </>
              ) : (
                "Tạo mới"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface EditClientGrDialogProps {
  clientGr: ClientGroup;
  trigger?: React.ReactNode;
}

export function EditClientGrDialog({ clientGr, trigger }: EditClientGrDialogProps) {
  const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ClientGrFormData>({
    resolver: zodResolver(clientGrSchema),
    defaultValues: {
      client_group_name: clientGr.client_group_name,
    },
  });

  const onSubmit = async (data: ClientGrFormData) => {
    if (!isDirty) {
      setOpen(false);
      return;
    }

    try {
      await updateClientGroup(clientGr.id, {
        client_group_name: data.client_group_name,
      });
      toast.success("Cập nhật nhóm Zalo thành công!");
      setOpen(false);
      mutate((key) => Array.isArray(key) && key[0] === "client-groups");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail ||
            "Có lỗi xảy ra khi cập nhật nhóm Zalo."
        )
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) reset({ client_group_name: clientGr.client_group_name });
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">
            Chỉnh sửa nhóm khách hàng Zalo
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Field data-invalid={!!errors.client_group_name}>
            <FieldLabel htmlFor="edit_client_group_name">Tên nhóm Zalo</FieldLabel>
            <Input
              id="edit_client_group_name"
              placeholder="Nhập tên nhóm Zalo"
              className="h-10"
              disabled={isSubmitting}
              aria-invalid={!!errors.client_group_name}
              {...register("client_group_name")}
            />
            <FieldError errors={[errors.client_group_name]} />
          </Field>

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={isSubmitting}>
                Hủy bỏ
              </Button>
            </DialogClose>
            <Button
              type="submit"
              className="bg-[#B54F2C]"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Spinner className="mr-2" />
                  Đang xử lý...
                </>
              ) : (
                "Lưu chỉnh sửa"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface DeleteClientGrDialogProps {
  id: string;
  trigger?: React.ReactNode;
}

export function DeleteClientGrDialog({ id, trigger }: DeleteClientGrDialogProps) {
  const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteClientGroup(id);
      toast.success("Xóa nhóm Zalo thành công!");
      setOpen(false);
      mutate((key) => Array.isArray(key) && key[0] === "client-groups");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail || "Có lỗi xảy ra khi xóa nhóm Zalo."
        )
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="text-destructive text-2xl">
            Thông báo
          </DialogTitle>
          <DialogDescription>
            Bạn có chắc chắn muốn xóa nhóm khách hàng Zalo này không?
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="pt-2">
          <DialogClose asChild>
            <Button variant="outline" disabled={isDeleting}>
              Hủy
            </Button>
          </DialogClose>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <>
                <Spinner className="mr-2" />
                Đang xử lý...
              </>
            ) : (
              "Xóa nhóm"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
