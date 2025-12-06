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
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  createGroupShipTo,
  updateGroupShipTo,
  deleteGroupShipTo,
  type GroupShipTo,
} from "@/lib/data/group-ship-tos";
import { toast } from "sonner";
import { useSWRConfig } from "swr";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/lib/error-message";

// Validation schema for create
const createShipToSchema = z.object({
  ship_to_sap_name: z
    .string()
    .min(1, "Vui lòng nhập tên Ship-to")
    .max(100, "Tên Ship-to tối đa 100 ký tự"),
  ship_to_address: z
    .string()
    .max(255, "Địa chỉ Ship-to tối đa 255 ký tự")
    .optional(),
  ship_to_sap_id: z
    .string()
    .min(1, "Vui lòng nhập Ship-to SAP ID")
    .max(100, "Ship-to SAP ID tối đa 100 ký tự"),
});

type CreateShipToFormData = z.infer<typeof createShipToSchema>;

// Validation schema for update
const updateShipToSchema = z.object({
  ship_to_sap_name: z
    .string()
    .min(1, "Vui lòng nhập tên Ship-to")
    .max(100, "Tên Ship-to tối đa 100 ký tự"),
  ship_to_address: z
    .string()
    .max(255, "Địa chỉ Ship-to tối đa 255 ký tự")
    .optional(),
  ship_to_sap_id: z
    .string()
    .min(1, "Vui lòng nhập Ship-to SAP ID")
    .max(100, "Ship-to SAP ID tối đa 100 ký tự"),
});

type UpdateShipToFormData = z.infer<typeof updateShipToSchema>;

interface CreateShipToDialogProps {
  zaloGroupId: string;
  trigger?: React.ReactNode;
}

export function CreateShipToDialog({
  zaloGroupId,
  trigger,
}: CreateShipToDialogProps) {
  const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateShipToFormData>({
    resolver: zodResolver(createShipToSchema),
    defaultValues: {
      ship_to_sap_name: "",
      ship_to_address: "",
      ship_to_sap_id: "",
    },
  });

  const onSubmit = async (data: CreateShipToFormData) => {
    try {
      await createGroupShipTo({
        zalo_group_id: zaloGroupId,
        ship_to_sap_id: data.ship_to_sap_id,
        ship_to_sap_name: data.ship_to_sap_name,
        ship_to_address: data.ship_to_address || undefined,
      });
      toast.success("Tạo Ship-to thành công!");
      setOpen(false);
      reset();
      mutate((key) => Array.isArray(key) && key[0] === "group-ship-tos");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại sau"
        )
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) {
          reset();
        }
      }}
    >
      <DialogTrigger asChild>
        {trigger ?? (
          <Button className="bg-[#B54F2C]">
            <Plus />
            Tạo Ship-to
          </Button>
        )}
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">Tạo Ship-to mới</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4">
            <Field data-invalid={!!errors.ship_to_sap_name} className="gap-2">
              <FieldLabel htmlFor="create_ship_to_sap_name">
                Tên Ship-to
              </FieldLabel>
              <Input
                id="create_ship_to_sap_name"
                placeholder="Nhập tên Ship-to"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.ship_to_sap_name}
                {...register("ship_to_sap_name")}
              />
              <FieldError errors={[errors.ship_to_sap_name]} />
            </Field>

            <Field data-invalid={!!errors.ship_to_address} className="gap-2">
              <FieldLabel htmlFor="create_ship_to_address">
                Địa chỉ Ship-to
              </FieldLabel>
              <Input
                id="create_ship_to_address"
                placeholder="Nhập địa chỉ Ship-to"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.ship_to_address}
                {...register("ship_to_address")}
              />
              <FieldError errors={[errors.ship_to_address]} />
            </Field>

            <Field data-invalid={!!errors.ship_to_sap_id} className="gap-2">
              <FieldLabel htmlFor="create_ship_to_sap_id">
                Ship-to SAP ID
              </FieldLabel>
              <Input
                id="create_ship_to_sap_id"
                placeholder="Nhập Ship-to SAP ID"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.ship_to_sap_id}
                {...register("ship_to_sap_id")}
              />
              <FieldError errors={[errors.ship_to_sap_id]} />
            </Field>
          </div>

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

interface EditShipToDialogProps {
  shipTo: GroupShipTo;
  trigger?: React.ReactNode;
}

export function EditShipToDialog({ shipTo, trigger }: EditShipToDialogProps) {
  const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UpdateShipToFormData>({
    resolver: zodResolver(updateShipToSchema),
    defaultValues: {
      ship_to_sap_name: shipTo.ship_to_sap_name || "",
      ship_to_address: shipTo.ship_to_address || "",
      ship_to_sap_id: shipTo.ship_to_sap_id,
    },
  });

  const onSubmit = async (data: UpdateShipToFormData) => {
    try {
      await updateGroupShipTo(shipTo.id, {
        ship_to_sap_name: data.ship_to_sap_name,
        ship_to_address: data.ship_to_address || undefined,
        ship_to_sap_id: data.ship_to_sap_id,
      });
      toast.success("Cập nhật Ship-to thành công!");
      setOpen(false);
      mutate((key) => Array.isArray(key) && key[0] === "group-ship-tos");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại sau"
        )
      );
    }
  };

  // Reset form when dialog opens with new data
  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen) {
      reset({
        ship_to_sap_name: shipTo.ship_to_sap_name || "",
        ship_to_address: shipTo.ship_to_address || "",
        ship_to_sap_id: shipTo.ship_to_sap_id,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">
            Chỉnh sửa thông tin Ship-to
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4">
            <Field data-invalid={!!errors.ship_to_sap_name} className="gap-2">
              <FieldLabel htmlFor="edit_ship_to_sap_name">
                Tên Ship-to
              </FieldLabel>
              <Input
                id="edit_ship_to_sap_name"
                placeholder="Nhập tên Ship-to"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.ship_to_sap_name}
                {...register("ship_to_sap_name")}
              />
              <FieldError errors={[errors.ship_to_sap_name]} />
            </Field>

            <Field data-invalid={!!errors.ship_to_address} className="gap-2">
              <FieldLabel htmlFor="edit_ship_to_address">
                Địa chỉ Ship-to
              </FieldLabel>
              <Input
                id="edit_ship_to_address"
                placeholder="Nhập địa chỉ Ship-to"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.ship_to_address}
                {...register("ship_to_address")}
              />
              <FieldError errors={[errors.ship_to_address]} />
            </Field>

            <Field data-invalid={!!errors.ship_to_sap_id} className="gap-2">
              <FieldLabel htmlFor="edit_ship_to_sap_id">
                Ship-to SAP ID
              </FieldLabel>
              <Input
                id="edit_ship_to_sap_id"
                placeholder="Nhập Ship-to SAP ID"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.ship_to_sap_id}
                {...register("ship_to_sap_id")}
              />
              <FieldError errors={[errors.ship_to_sap_id]} />
            </Field>
          </div>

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

interface DeleteShipToDialogProps {
  id: string;
  trigger?: React.ReactNode;
}

export function DeleteShipToDialog({ id, trigger }: DeleteShipToDialogProps) {
  const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteGroupShipTo(id);
      toast.success("Xóa Ship-to thành công!");
      setOpen(false);
      mutate((key) => Array.isArray(key) && key[0] === "group-ship-tos");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại sau"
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
            Bạn có chắc chắn muốn xóa Ship-to này không?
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
              "Xóa Ship-to"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Legacy interfaces and components for backward compatibility
interface ZaloCustomer {
  id: string;
  zaloName: string;
  shipToAddress: string;
  shipToSapId: string;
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
          <DialogTitle className="text-destructive text-2xl">
            Thông báo
          </DialogTitle>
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
