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
import { Plus, Upload, XIcon } from "lucide-react";
import { useState } from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  createGroupProduct,
  updateGroupProduct,
  deleteGroupProduct,
  type GroupProduct,
} from "@/lib/data/group-products";
import { toast } from "sonner";
import { useSWRConfig } from "swr";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/lib/error-message";
import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/kibo-ui/dropzone";
import { FileIcon, defaultStyles } from "react-file-icon";

const createProductSchema = z.object({
  product_name_full: z
    .string()
    .min(1, "Vui lòng nhập tên sản phẩm")
    .max(100, "Tên sản phẩm tối đa 100 ký tự"),
  product_sap_id: z
    .string()
    .min(1, "Vui lòng nhập SAP ID")
    .max(100, "SAP ID tối đa 100 ký tự"),
  dictionaries: z.string().max(255, "Tên gọi khác tối đa 255 ký tự").optional(),
  sap_unit: z.string().optional(),
  sell_unit: z.string().optional(),
  price: z
    .string()
    .min(1, "Vui lòng nhập giá tiền")
    .max(100, "Giá tiền tối đa 100 ký tự")
    .regex(/^\d+$/, "Giá tiền không hợp lệ")
    .refine(
      (val) => parseInt(val, 10) >= 0,
      "Giá tiền phải lớn hơn hoặc bằng 0"
    ),
});

type CreateProductFormData = z.infer<typeof createProductSchema>;

const updateProductSchema = z.object({
  product_name_full: z
    .string()
    .min(1, "Vui lòng nhập tên sản phẩm")
    .max(100, "Tên sản phẩm tối đa 100 ký tự"),
  product_sap_id: z
    .string()
    .min(1, "Vui lòng nhập SAP ID")
    .max(100, "SAP ID tối đa 100 ký tự"),
  dictionaries: z.string().max(255, "Tên gọi khác tối đa 255 ký tự").optional(),
  sap_unit: z.string().optional(),
  sell_unit: z.string().optional(),
  price: z
    .string()
    .min(1, "Vui lòng nhập giá tiền")
    .max(100, "Giá tiền tối đa 100 ký tự")
    .regex(/^\d+$/, "Giá tiền không hợp lệ")
    .refine(
      (val) => parseInt(val, 10) >= 0,
      "Giá tiền phải lớn hơn hoặc bằng 0"
    ),
});

type UpdateProductFormData = z.infer<typeof updateProductSchema>;

interface CreateProductDialogProps {
  clientGroupId: string;
  trigger?: React.ReactNode;
}

export function CreateProductDialog({
  clientGroupId,
  trigger,
}: CreateProductDialogProps) {
  const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);
  const [displayPrice, setDisplayPrice] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateProductFormData>({
    resolver: zodResolver(createProductSchema),
    defaultValues: {
      product_name_full: "",
      product_sap_id: "",
      dictionaries: "",
      sap_unit: "",
      sell_unit: "",
      price: "",
    },
  });

  const formatPriceInput = (value: string) => {
    // Remove all non-digit characters
    const numericValue = value.replace(/\D/g, "");
    // Format with commas
    return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    const formattedValue = formatPriceInput(rawValue);
    setDisplayPrice(formattedValue);
    setValue("price", rawValue, { shouldValidate: true });
  };

  const onSubmit = async (data: CreateProductFormData) => {
    try {
      await createGroupProduct({
        client_group_id: clientGroupId,
        product_name_full: data.product_name_full,
        product_name: data.product_name_full,
        product_sap_id: data.product_sap_id,
        dictionaries: data.dictionaries || undefined,
        sap_unit: data.sap_unit || undefined,
        sell_unit: data.sell_unit || undefined,
        price: data.price,
      });
      toast.success("Tạo sản phẩm thành công!");
      setOpen(false);
      reset();
      setDisplayPrice("");
      mutate((key) => Array.isArray(key) && key[0] === "group-products");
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
          setDisplayPrice("");
        }
      }}
    >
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

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4">
            <Field data-invalid={!!errors.product_name_full} className="gap-2">
              <FieldLabel htmlFor="product_name_full">Tên sản phẩm</FieldLabel>
              <Input
                id="product_name_full"
                placeholder="Nhập tên sản phẩm"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.product_name_full}
                {...register("product_name_full")}
              />
              <FieldError errors={[errors.product_name_full]} />
            </Field>

            <Field data-invalid={!!errors.product_sap_id} className="gap-2">
              <FieldLabel htmlFor="product_sap_id">Sản phẩm SAP ID</FieldLabel>
              <Input
                id="product_sap_id"
                placeholder="Nhập sản phẩm SAP ID"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.product_sap_id}
                {...register("product_sap_id")}
              />
              <FieldError errors={[errors.product_sap_id]} />
            </Field>

            <Field data-invalid={!!errors.dictionaries} className="gap-2">
              <FieldLabel htmlFor="dictionaries">Tên gọi khác</FieldLabel>
              <Input
                id="dictionaries"
                placeholder="Nhập Tên gọi khác"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.dictionaries}
                {...register("dictionaries")}
              />
              <FieldError errors={[errors.dictionaries]} />
            </Field>

            <Field data-invalid={!!errors.sap_unit} className="gap-2">
              <FieldLabel htmlFor="sap_unit">Đơn vị SAP</FieldLabel>
              <Input
                id="sap_unit"
                placeholder="Nhập đơn vị SAP"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.sap_unit}
                {...register("sap_unit")}
              />
              <FieldError errors={[errors.sap_unit]} />
            </Field>

            <Field data-invalid={!!errors.sell_unit} className="gap-2">
              <FieldLabel htmlFor="sell_unit">Đơn vị bán hàng</FieldLabel>
              <Input
                id="sell_unit"
                placeholder="Nhập đơn vị bán hàng"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.sell_unit}
                {...register("sell_unit")}
              />
              <FieldError errors={[errors.sell_unit]} />
            </Field>

            <Field data-invalid={!!errors.price} className="gap-2">
              <FieldLabel htmlFor="price">Giá tiền (VND)</FieldLabel>
              <InputGroup className="h-10">
                <InputGroupInput
                  id="price"
                  placeholder="Nhập giá tiền"
                  className="h-10"
                  disabled={isSubmitting}
                  aria-invalid={!!errors.price}
                  value={displayPrice}
                  onChange={handlePriceChange}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>VND</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              <FieldError errors={[errors.price]} />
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

interface EditProductDialogProps {
  product: GroupProduct;
  trigger?: React.ReactNode;
}

export function EditProductDialog({
  product,
  trigger,
}: EditProductDialogProps) {
  const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);

  const formatPrice = (price: string) => {
    const numericValue = price.replace(/\D/g, "");
    return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const [displayPrice, setDisplayPrice] = useState(formatPrice(product.price));

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<UpdateProductFormData>({
    resolver: zodResolver(updateProductSchema),
    defaultValues: {
      product_name_full: product.product_name_full,
      product_sap_id: product.product_sap_id,
      dictionaries: product.dictionaries || "",
      sap_unit: product.sap_unit || "",
      sell_unit: product.sell_unit || "",
      price: String(product.price),
    },
  });

  const formatPriceInput = (value: string) => {
    const numericValue = value.replace(/\D/g, "");
    return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    const formattedValue = formatPriceInput(rawValue);
    setDisplayPrice(formattedValue);
    setValue("price", rawValue, { shouldValidate: true });
  };

  const onSubmit = async (data: UpdateProductFormData) => {
    try {
      await updateGroupProduct(product.id, {
        product_name_full: data.product_name_full,
        product_sap_id: data.product_sap_id,
        dictionaries: (data.dictionaries ?? "").trim(),
        sap_unit: data.sap_unit || undefined,
        sell_unit: data.sell_unit || undefined,
        price: data.price,
      });
      toast.success("Cập nhật sản phẩm thành công!");
      setOpen(false);
      mutate((key) => Array.isArray(key) && key[0] === "group-products");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại sau"
        )
      );
    }
  };

  // Reset form when dialog opens with new product data
  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen) {
      reset({
        product_name_full: product.product_name_full || product.product_name,
        product_sap_id: product.product_sap_id,
        dictionaries: product.dictionaries || "",
        sap_unit: product.sap_unit || "",
        sell_unit: product.sell_unit || "",
        price: String(product.price),
      });
      setDisplayPrice(formatPrice(product.price));
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">Chỉnh sửa sản phẩm</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4">
            <Field data-invalid={!!errors.product_name_full} className="gap-2">
              <FieldLabel htmlFor="edit_product_name_full">Tên sản phẩm</FieldLabel>
              <Input
                id="edit_product_name_full"
                placeholder="Nhập tên sản phẩm"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.product_name_full}
                {...register("product_name_full")}
              />
              <FieldError errors={[errors.product_name_full]} />
            </Field>

            <Field data-invalid={!!errors.product_sap_id} className="gap-2">
              <FieldLabel htmlFor="edit_product_sap_id">
                Sản phẩm SAP ID
              </FieldLabel>
              <Input
                id="edit_product_sap_id"
                placeholder="Nhập sản phẩm SAP ID"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.product_sap_id}
                {...register("product_sap_id")}
              />
              <FieldError errors={[errors.product_sap_id]} />
            </Field>

            <Field data-invalid={!!errors.dictionaries} className="gap-2">
              <FieldLabel htmlFor="edit_dictionaries">Tên gọi khác</FieldLabel>
              <Input
                id="edit_dictionaries"
                placeholder="Nhập Tên gọi khác"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.dictionaries}
                {...register("dictionaries")}
              />
              <FieldError errors={[errors.dictionaries]} />
            </Field>

            <Field data-invalid={!!errors.sap_unit} className="gap-2">
              <FieldLabel htmlFor="edit_sap_unit">Đơn vị SAP</FieldLabel>
              <Input
                id="edit_sap_unit"
                placeholder="Nhập đơn vị SAP"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.sap_unit}
                {...register("sap_unit")}
              />
              <FieldError errors={[errors.sap_unit]} />
            </Field>

            <Field data-invalid={!!errors.sell_unit} className="gap-2">
              <FieldLabel htmlFor="edit_sell_unit">Đơn vị bán hàng</FieldLabel>
              <Input
                id="edit_sell_unit"
                placeholder="Nhập đơn vị bán hàng"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.sell_unit}
                {...register("sell_unit")}
              />
              <FieldError errors={[errors.sell_unit]} />
            </Field>

            <Field data-invalid={!!errors.price} className="gap-2">
              <FieldLabel htmlFor="edit_price">Giá tiền (VND)</FieldLabel>
              <InputGroup className="h-10">
                <InputGroupInput
                  id="edit_price"
                  placeholder="Nhập giá tiền"
                  className="h-10"
                  disabled={isSubmitting}
                  aria-invalid={!!errors.price}
                  value={displayPrice}
                  onChange={handlePriceChange}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>VND</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              <FieldError errors={[errors.price]} />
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

interface DeleteProductDialogProps {
  id: string;
  trigger?: React.ReactNode;
}

export function DeleteProductDialog({ id, trigger }: DeleteProductDialogProps) {
  const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteGroupProduct(id);
      toast.success("Xóa sản phẩm thành công!");
      setOpen(false);
      mutate((key) => Array.isArray(key) && key[0] === "group-products");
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
            Bạn có chắc chắn muốn xóa sản phẩm này không?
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
              "Xóa sản phẩm"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

interface ImportProductDialogProps {
  clientGroupId: string;
  trigger?: React.ReactNode;
}

export function ImportProductDialog({
  clientGroupId,
  trigger,
}: ImportProductDialogProps) {
  const [open, setOpen] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleDrop = (acceptedFiles: File[]) => {
    setFiles(acceptedFiles);
  };

  const handleSubmit = async () => {
    if (files.length === 0) {
      toast.error("Vui lòng chọn file để tải lên");
      return;
    }

    // TODO: Implement file upload logic
    toast.success("Tải lên tệp tin thành công!");
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) {
          setFiles([]);
        }
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">Nhập tệp tin sản phẩm</DialogTitle>
        </DialogHeader>

        <div className="py-4">
          <Dropzone
            src={files.length > 0 ? files : undefined}
            onDrop={handleDrop}
            maxFiles={1}
            accept={{
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
                [".xlsx"],
              "application/vnd.ms-excel": [".xls"],
              "text/csv": [".csv"],
            }}
            className="min-h-60 border-dashed whitespace-normal!"
          >
            <DropzoneEmptyState>
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="flex size-16 items-center justify-center rounded-full bg-[#FFF4ED] text-[#B54F2C]">
                  <Upload className="size-5" />
                </div>
                <p className="text-base">
                  <span className="text-[#0066CC] font-medium">
                    Chọn file từ thiết bị hoặc kéo thả
                  </span>{" "}
                  <span className="text-muted-foreground">để tải lên</span>
                </p>
              </div>
            </DropzoneEmptyState>
            <DropzoneContent>
              {files.length > 0 && (
                <div className="flex flex-col items-center justify-center gap-4">
                  <div className="relative shrink-0 size-16 bg-secondary flex items-center justify-center rounded-md border">
                    <span
                      className="rounded-full absolute bg-destructive/25 -top-2 -right-2 cursor-pointer p-1 size-5"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFiles([]);
                      }}
                    >
                      <XIcon className="size-3" strokeWidth={3} />
                    </span>
                    <div className="shrink-0 [&_svg]:size-12! ">
                      <FileIcon
                        extension={files[0].name.split(".").pop() || ""}
                        {...defaultStyles[
                          files[0].name
                            .split(".")
                            .pop() as keyof typeof defaultStyles
                        ]}
                      />
                    </div>
                  </div>
                  <p className="font-medium text-base text-center">
                    {files[0].name}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Kéo thả hoặc click để thay đổi file
                  </p>
                </div>
              )}
            </DropzoneContent>
          </Dropzone>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Hủy bỏ</Button>
          </DialogClose>
          <Button className="bg-[#B54F2C]" onClick={handleSubmit}>
            Đồng ý
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
