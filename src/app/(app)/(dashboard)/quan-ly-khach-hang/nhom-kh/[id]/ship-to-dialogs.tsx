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
import { CheckIcon, Clock4Icon, Plus, Upload, XIcon } from "lucide-react";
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
import { Label } from "@/components/ui/label";
import {
  Tags,
  TagsContent,
  TagsEmpty,
  TagsGroup,
  TagsInput,
  TagsItem,
  TagsList,
  TagsTrigger,
  TagsValue,
} from "@/components/kibo-ui/tags";
import { Checkbox } from "@/components/ui/checkbox";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/kibo-ui/dropzone";
import { FileIcon, defaultStyles } from "react-file-icon";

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
  dictionaries: z.string().optional(),
  delivery_days: z.array(z.number()).optional(),
  delivery_start_hour: z.number().min(0).max(23).optional(),
  delivery_end_hour: z.number().min(0).max(23).optional(),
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
  dictionaries: z.string().optional(),
  delivery_days: z.array(z.number()).optional(),
  delivery_start_hour: z.number().min(0).max(23).optional(),
  delivery_end_hour: z.number().min(0).max(23).optional(),
});

type UpdateShipToFormData = z.infer<typeof updateShipToSchema>;

const tags = [
  { id: "0", label: "Hàng ngày" },
  { id: "5", label: "Thứ 5" },
  { id: "2", label: "Thứ 2" },
  { id: "6", label: "Thứ 6" },
  { id: "3", label: "Thứ 3" },
  { id: "7", label: "Thứ 7" },
  { id: "4", label: "Thứ 4" },
];

interface CreateShipToDialogProps {
  clientGroupId: string;
  trigger?: React.ReactNode;
}

export function CreateShipToDialog({
  clientGroupId,
  trigger,
}: CreateShipToDialogProps) {
  const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);

  const [selected, setSelected] = useState<string[]>([]);
  const [fromHour, setFromHour] = useState<string>("");
  const [toHour, setToHour] = useState<string>("");
  const [fromHourOpen, setFromHourOpen] = useState(false);
  const [toHourOpen, setToHourOpen] = useState(false);
  const [hourError, setHourError] = useState<string>("");

  const hours = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, "0")
  );
  const handleRemove = (value: string) => {
    if (!selected.includes(value)) {
      return;
    }
    if (value === "0") {
      setSelected([]);
    } else {
      setSelected((prev) => prev.filter((v) => v !== value && v !== "0"));
    }
  };
  const handleSelect = (value: string) => {
    if (selected.includes(value)) {
      handleRemove(value);
      return;
    }
    if (value === "0") {
      setSelected(["0", "2", "3", "4", "5", "6", "7"]);
    } else {
      setSelected((prev) => [...prev, value]);
    }
  };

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
      dictionaries: "",
    },
  });

  const onSubmit = async (data: CreateShipToFormData) => {
    try {
      let delivery_days: number[] | undefined = undefined;
      if (selected.length > 0) {
        if (selected.includes("0")) {
          delivery_days = [2, 3, 4, 5, 6, 7];
        } else {
          delivery_days = selected.map(Number);
        }
      }
      const delivery_start_hour = fromHour ? parseInt(fromHour, 10) : undefined;
      const delivery_end_hour = toHour ? parseInt(toHour, 10) : undefined;

      // Validate hours
      if (
        delivery_start_hour !== undefined &&
        delivery_end_hour !== undefined
      ) {
        if (delivery_start_hour >= delivery_end_hour) {
          setHourError("Từ giờ phải nhỏ hơn đến giờ");
          return;
        }
      }
      setHourError("");

      await createGroupShipTo({
        client_group_id: clientGroupId,
        ship_to_sap_id: data.ship_to_sap_id,
        ship_to_sap_name: data.ship_to_sap_name,
        ship_to_address: data.ship_to_address || undefined,
        dictionaries: data.dictionaries || undefined,
        delivery_days,
        delivery_start_hour,
        delivery_end_hour,
      });
      toast.success("Tạo Ship-to thành công!");
      setOpen(false);
      reset();
      setSelected([]);
      setFromHour("");
      setToHour("");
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
          setSelected([]);
          setFromHour("");
          setToHour("");
          setHourError("");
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
      <DialogContent showCloseButton={false} className="md:max-w-2xl">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Field
                data-invalid={!!errors.ship_to_address}
                className="gap-2 col-span-1 md:col-span-2"
              >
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

            <Field data-invalid={!!errors.dictionaries} className="gap-2">
              <FieldLabel htmlFor="create_dictionaries">
                Tên gọi khác
              </FieldLabel>
              <Input
                id="create_dictionaries"
                placeholder="Nhập Tên gọi khác"
                className="h-10"
                disabled={isSubmitting}
                aria-invalid={!!errors.dictionaries}
                {...register("dictionaries")}
              />
              <FieldError errors={[errors.dictionaries]} />
            </Field>

            <Label>Lịch trình giao hàng</Label>

            <Tags
              className="w-full"
              showSearch={false}
              placeholder="Ngày giao hàng"
            >
              <TagsTrigger>
                {selected.map((tag) => (
                  <TagsValue
                    key={tag}
                    onRemove={() => handleRemove(tag)}
                    variant="secondary"
                    className="bg-[#E0E0E0] dark:bg-secondary rounded"
                  >
                    {tags.find((t) => t.id === tag)?.label}
                  </TagsValue>
                ))}
              </TagsTrigger>
              <TagsContent>
                <TagsInput placeholder="Ngày giao hàng" />
                <TagsList>
                  <TagsEmpty />
                  <TagsGroup>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {tags.map((tag) => (
                        <TagsItem
                          key={tag.id}
                          onSelect={handleSelect}
                          value={tag.id}
                          className="justify-start gap-2 [&_svg:not([class*='text-'])]:text-primary-foreground"
                        >
                          <Checkbox checked={selected.includes(tag.id)} />
                          {tag.label}
                        </TagsItem>
                      ))}
                    </div>
                  </TagsGroup>
                </TagsList>
              </TagsContent>
            </Tags>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field className="gap-2">
                <FieldLabel htmlFor="">Từ giờ</FieldLabel>
                <Popover
                  open={fromHourOpen}
                  onOpenChange={setFromHourOpen}
                  modal
                >
                  <PopoverTrigger asChild>
                    <InputGroup className="h-10 cursor-pointer">
                      <InputGroupInput
                        placeholder="hh"
                        className="h-10 cursor-pointer"
                        value={fromHour}
                        readOnly
                      />
                      <InputGroupAddon align="inline-end">
                        <Clock4Icon />
                      </InputGroupAddon>
                    </InputGroup>
                  </PopoverTrigger>
                  <PopoverContent className="w-[200px] p-0" align="start">
                    <div className="flex flex-col">
                      <div className="text-center py-2 text-sm text-muted-foreground border-b">
                        Từ Giờ
                      </div>
                      <div className="h-[200px] overflow-auto">
                        <div className="py-2 pl-2 pr-1 grid grid-cols-1 gap-1">
                          {hours.map((hour) => (
                            <Button
                              key={hour}
                              type="button"
                              onClick={() => setFromHour(hour)}
                              variant={
                                fromHour === hour ? "default" : "secondary"
                              }
                            >
                              {hour}
                            </Button>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2 p-2 border-t">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="flex-1 text-[#E67E50]"
                          onClick={() => {
                            const now = new Date();
                            setFromHour(
                              now.getHours().toString().padStart(2, "0")
                            );
                          }}
                        >
                          Giờ hiện tại
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          className="flex-1 bg-[#E67E50] hover:bg-[#D66E40]"
                          onClick={() => setFromHourOpen(false)}
                        >
                          Chọn
                        </Button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </Field>

              <Field className="gap-2">
                <FieldLabel htmlFor="">Đến giờ</FieldLabel>
                <Popover open={toHourOpen} onOpenChange={setToHourOpen} modal>
                  <PopoverTrigger asChild>
                    <InputGroup className="h-10 cursor-pointer">
                      <InputGroupInput
                        placeholder="hh"
                        className="h-10 cursor-pointer"
                        value={toHour}
                        readOnly
                      />
                      <InputGroupAddon align="inline-end">
                        <Clock4Icon />
                      </InputGroupAddon>
                    </InputGroup>
                  </PopoverTrigger>
                  <PopoverContent className="w-[200px] p-0" align="start">
                    <div className="flex flex-col">
                      <div className="text-center py-2 text-sm text-muted-foreground border-b">
                        Đến Giờ
                      </div>

                      <div className="h-[200px] overflow-auto">
                        <div className="py-2 pl-2 pr-1 grid grid-cols-1 gap-1">
                          {hours.map((hour) => (
                            <Button
                              key={hour}
                              type="button"
                              onClick={() => setToHour(hour)}
                              variant={
                                toHour === hour ? "default" : "secondary"
                              }
                            >
                              {hour}
                            </Button>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2 p-2 border-t">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="flex-1 text-[#E67E50]"
                          onClick={() => {
                            const now = new Date();
                            setToHour(
                              now.getHours().toString().padStart(2, "0")
                            );
                          }}
                        >
                          Giờ hiện tại
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          className="flex-1 bg-[#E67E50] hover:bg-[#D66E40]"
                          onClick={() => setToHourOpen(false)}
                        >
                          Chọn
                        </Button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </Field>
            </div>

            {hourError && <FieldError errors={[{ message: hourError }]} />}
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

  const [selected, setSelected] = useState<string[]>(
    shipTo.delivery_days?.map(String) || []
  );
  const [fromHour, setFromHour] = useState<string>(
    shipTo.delivery_start_hour !== null &&
      shipTo.delivery_start_hour !== undefined
      ? shipTo.delivery_start_hour.toString().padStart(2, "0")
      : ""
  );
  const [toHour, setToHour] = useState<string>(
    shipTo.delivery_end_hour !== null && shipTo.delivery_end_hour !== undefined
      ? shipTo.delivery_end_hour.toString().padStart(2, "0")
      : ""
  );
  const [fromHourOpen, setFromHourOpen] = useState(false);
  const [toHourOpen, setToHourOpen] = useState(false);
  const [hourError, setHourError] = useState<string>("");

  const hours = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, "0")
  );

  const handleRemove = (value: string) => {
    if (!selected.includes(value)) {
      return;
    }
    if (value === "0") {
      setSelected([]);
    } else {
      setSelected((prev) => prev.filter((v) => v !== value && v !== "0"));
    }
  };

  const handleSelect = (value: string) => {
    if (selected.includes(value)) {
      handleRemove(value);
      return;
    }
    if (value === "0") {
      setSelected(["0", "2", "3", "4", "5", "6", "7"]);
    } else {
      setSelected((prev) => [...prev, value]);
    }
  };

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
      dictionaries: shipTo.dictionaries || "",
    },
  });

  const onSubmit = async (data: UpdateShipToFormData) => {
    try {
      let delivery_days: number[] | undefined = undefined;
      if (selected.length > 0) {
        if (selected.includes("0")) {
          delivery_days = [2, 3, 4, 5, 6, 7];
        } else {
          delivery_days = selected.map(Number);
        }
      }
      const delivery_start_hour = fromHour ? parseInt(fromHour, 10) : undefined;
      const delivery_end_hour = toHour ? parseInt(toHour, 10) : undefined;

      // Validate hours
      if (
        delivery_start_hour !== undefined &&
        delivery_end_hour !== undefined
      ) {
        if (delivery_start_hour >= delivery_end_hour) {
          setHourError("Từ giờ phải nhỏ hơn đến giờ");
          return;
        }
      }
      setHourError("");

      await updateGroupShipTo(shipTo.id, {
        ship_to_sap_name: data.ship_to_sap_name,
        ship_to_address: data.ship_to_address || undefined,
        ship_to_sap_id: data.ship_to_sap_id,
        dictionaries: data.dictionaries || undefined,
        delivery_days,
        delivery_start_hour,
        delivery_end_hour,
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
        dictionaries: shipTo.dictionaries || "",
      });

      const deliveryDays = shipTo.delivery_days || [];
      const allWeekdays = [2, 3, 4, 5, 6, 7];
      const hasAllWeekdays = allWeekdays.every((day) =>
        deliveryDays.includes(day)
      );

      if (hasAllWeekdays && deliveryDays.length === 6) {
        setSelected(["0", "2", "3", "4", "5", "6", "7"]);
      } else {
        setSelected(deliveryDays.map(String));
      }

      setFromHour(
        shipTo.delivery_start_hour !== null &&
          shipTo.delivery_start_hour !== undefined
          ? shipTo.delivery_start_hour.toString().padStart(2, "0")
          : ""
      );
      setToHour(
        shipTo.delivery_end_hour !== null &&
          shipTo.delivery_end_hour !== undefined
          ? shipTo.delivery_end_hour.toString().padStart(2, "0")
          : ""
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-2xl">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Field
                data-invalid={!!errors.ship_to_address}
                className="gap-2 col-span-1 md:col-span-2"
              >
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

            <Label>Lịch trình giao hàng</Label>

            <Tags
              className="w-full"
              showSearch={false}
              placeholder="Ngày giao hàng"
            >
              <TagsTrigger>
                {selected.map((tag) => (
                  <TagsValue
                    key={tag}
                    onRemove={() => handleRemove(tag)}
                    variant="secondary"
                    className="bg-[#E0E0E0] dark:bg-secondary rounded"
                  >
                    {tags.find((t) => t.id === tag)?.label}
                  </TagsValue>
                ))}
              </TagsTrigger>
              <TagsContent>
                <TagsInput placeholder="Ngày giao hàng" />
                <TagsList>
                  <TagsEmpty />
                  <TagsGroup>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {tags.map((tag) => (
                        <TagsItem
                          key={tag.id}
                          onSelect={handleSelect}
                          value={tag.id}
                          className="justify-start gap-2 [&_svg:not([class*='text-'])]:text-primary-foreground"
                        >
                          <Checkbox checked={selected.includes(tag.id)} />
                          {tag.label}
                        </TagsItem>
                      ))}
                    </div>
                  </TagsGroup>
                </TagsList>
              </TagsContent>
            </Tags>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field className="gap-2">
                <FieldLabel htmlFor="">Từ giờ</FieldLabel>
                <Popover
                  open={fromHourOpen}
                  onOpenChange={setFromHourOpen}
                  modal
                >
                  <PopoverTrigger asChild>
                    <InputGroup className="h-10 cursor-pointer">
                      <InputGroupInput
                        placeholder="hh"
                        className="h-10 cursor-pointer"
                        value={fromHour}
                        readOnly
                      />
                      <InputGroupAddon align="inline-end">
                        <Clock4Icon />
                      </InputGroupAddon>
                    </InputGroup>
                  </PopoverTrigger>
                  <PopoverContent className="w-[200px] p-0" align="start">
                    <div className="flex flex-col">
                      <div className="text-center py-2 text-sm text-muted-foreground border-b">
                        Từ Giờ
                      </div>
                      <div className="h-[200px] overflow-auto">
                        <div className="py-2 pl-2 pr-1 grid grid-cols-1 gap-1">
                          {hours.map((hour) => (
                            <Button
                              key={hour}
                              type="button"
                              variant="ghost"
                              size="sm"
                              className={`justify-start ${
                                fromHour === hour
                                  ? "bg-[#E67E50] text-white hover:bg-[#D66E40] hover:text-white"
                                  : ""
                              }`}
                              onClick={() => setFromHour(hour)}
                            >
                              {hour}
                            </Button>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2 p-2 border-t">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="flex-1 text-[#E67E50]"
                          onClick={() => {
                            const now = new Date();
                            setFromHour(
                              now.getHours().toString().padStart(2, "0")
                            );
                          }}
                        >
                          Giờ hiện tại
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          className="flex-1 bg-[#E67E50] hover:bg-[#D66E40]"
                          onClick={() => setFromHourOpen(false)}
                        >
                          Chọn
                        </Button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </Field>

              <Field className="gap-2">
                <FieldLabel htmlFor="">Đến giờ</FieldLabel>
                <Popover open={toHourOpen} onOpenChange={setToHourOpen} modal>
                  <PopoverTrigger asChild>
                    <InputGroup className="h-10 cursor-pointer">
                      <InputGroupInput
                        placeholder="hh"
                        className="h-10 cursor-pointer"
                        value={toHour}
                        readOnly
                      />
                      <InputGroupAddon align="inline-end">
                        <Clock4Icon />
                      </InputGroupAddon>
                    </InputGroup>
                  </PopoverTrigger>
                  <PopoverContent className="w-[200px] p-0" align="start">
                    <div className="flex flex-col">
                      <div className="text-center py-2 text-sm text-muted-foreground border-b">
                        Đến Giờ
                      </div>

                      <div className="h-[200px] overflow-auto">
                        <div className="py-2 pl-2 pr-1 grid grid-cols-1 gap-1">
                          {hours.map((hour) => (
                            <Button
                              key={hour}
                              type="button"
                              variant="ghost"
                              size="sm"
                              className={`justify-start ${
                                toHour === hour
                                  ? "bg-[#E67E50] text-white hover:bg-[#D66E40] hover:text-white"
                                  : ""
                              }`}
                              onClick={() => setToHour(hour)}
                            >
                              {hour}
                            </Button>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2 p-2 border-t">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="flex-1 text-[#E67E50]"
                          onClick={() => {
                            const now = new Date();
                            setToHour(
                              now.getHours().toString().padStart(2, "0")
                            );
                          }}
                        >
                          Giờ hiện tại
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          className="flex-1 bg-[#E67E50] hover:bg-[#D66E40]"
                          onClick={() => setToHourOpen(false)}
                        >
                          Chọn
                        </Button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </Field>
            </div>

            {hourError && <FieldError errors={[{ message: hourError }]} />}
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

interface ImportShipToDialogProps {
  clientGroupId: string;
  trigger?: React.ReactNode;
}

export function ImportShipToDialog({
  clientGroupId,
  trigger,
}: ImportShipToDialogProps) {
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
          <DialogTitle className="text-xl">Nhập tệp tin Ship-to</DialogTitle>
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
