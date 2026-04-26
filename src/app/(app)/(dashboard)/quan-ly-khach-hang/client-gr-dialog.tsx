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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ClientGroup,
  createClientGroup,
  updateClientGroup,
  deleteClientGroup,
} from "@/lib/data/client-group";
import { Agent, getAgents } from "@/lib/data/agent";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSWRConfig } from "swr";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/lib/error-message";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const createClientGrSchema = z.object({
  client_group_name: z
    .string()
    .min(1, "Vui lòng nhập tên nhóm Zalo")
    .max(100, "Tên nhóm Zalo tối đa 100 ký tự"),
  agent_id: z.string().min(1, "Vui lòng chọn agent tương tác"),
});

const editClientGrSchema = z.object({
  client_group_name: z
    .string()
    .min(1, "Vui lòng nhập tên nhóm Zalo")
    .max(100, "Tên nhóm Zalo tối đa 100 ký tự"),
  agent_id: z.string().min(1, "Vui lòng chọn agent tương tác"),
});

type CreateClientGrFormData = z.infer<typeof createClientGrSchema>;
type EditClientGrFormData = z.infer<typeof editClientGrSchema>;

async function fetchAllAgents(): Promise<Agent[]> {
  const size = 100;
  let page = 1;
  let total = 0;
  let allAgents: Agent[] = [];

  do {
    const response = await getAgents(page, size);
    allAgents = [...allAgents, ...(response.items || [])];
    total = response.total;
    page += 1;
  } while (allAgents.length < total);

  return allAgents;
}

interface CreateClientGrDialogProps {
  trigger?: React.ReactNode;
}

export function CreateClientGrDialog({ trigger }: CreateClientGrDialogProps) {
  const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoadingAgents, setIsLoadingAgents] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateClientGrFormData>({
    resolver: zodResolver(createClientGrSchema),
    defaultValues: {
      client_group_name: "",
      agent_id: "",
    },
  });

  useEffect(() => {
    if (!open) return;

    const fetchAgents = async () => {
      setIsLoadingAgents(true);
      try {
        const allAgents = await fetchAllAgents();
        setAgents(allAgents);
      } catch {
        toast.error("Không thể tải danh sách agent tương tác.");
      } finally {
        setIsLoadingAgents(false);
      }
    };

    fetchAgents();
  }, [open]);

  const onSubmit = async (data: CreateClientGrFormData) => {
    try {
      await createClientGroup({
        client_group_name: data.client_group_name,
        agent_id: data.agent_id,
      });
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

          <Field data-invalid={!!errors.agent_id} className="mt-3">
            <FieldLabel htmlFor="agent_id">Chọn agent tương tác</FieldLabel>
            <Select
              disabled={isSubmitting || isLoadingAgents}
              onValueChange={(value) => setValue("agent_id", value, { shouldValidate: true })}
              value={watch("agent_id")}
            >
              <SelectTrigger id="agent_id" className="h-10 w-full" aria-invalid={!!errors.agent_id}>
                <SelectValue
                  placeholder={isLoadingAgents ? "Đang tải danh sách agent..." : "Chọn agent tương tác"}
                />
              </SelectTrigger>
              <SelectContent>
                {agents.map((agent) => (
                  <SelectItem key={agent.id} value={agent.id}>
                    {agent.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldError errors={[errors.agent_id]} />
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
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoadingAgents, setIsLoadingAgents] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<EditClientGrFormData>({
    resolver: zodResolver(editClientGrSchema),
    defaultValues: {
      client_group_name: clientGr.client_group_name,
      agent_id: clientGr.agent_id ?? "",
    },
  });

  useEffect(() => {
    if (!open) return;

    const fetchAgents = async () => {
      setIsLoadingAgents(true);
      try {
        const allAgents = await fetchAllAgents();
        setAgents(allAgents);
      } catch {
        toast.error("Không thể tải danh sách agent tương tác.");
      } finally {
        setIsLoadingAgents(false);
      }
    };

    fetchAgents();
  }, [open]);

  const onSubmit = async (data: EditClientGrFormData) => {
    if (!isDirty) {
      setOpen(false);
      return;
    }

    try {
      await updateClientGroup(clientGr.id, {
        client_group_name: data.client_group_name,
        agent_id: data.agent_id,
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
        if (!isOpen) {
          reset({
            client_group_name: clientGr.client_group_name,
            agent_id: clientGr.agent_id ?? "",
          });
        }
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

          <Field data-invalid={!!errors.agent_id} className="mt-3">
            <FieldLabel htmlFor="edit_agent_id">Chọn agent tương tác</FieldLabel>
            <Select
              disabled={isSubmitting || isLoadingAgents}
              onValueChange={(value) =>
                setValue("agent_id", value, {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              value={watch("agent_id")}
            >
              <SelectTrigger
                id="edit_agent_id"
                className="h-10 w-full"
                aria-invalid={!!errors.agent_id}
              >
                <SelectValue
                  placeholder={
                    isLoadingAgents
                      ? "Đang tải danh sách agent..."
                      : "Chọn agent tương tác"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {agents.map((agent) => (
                  <SelectItem key={agent.id} value={agent.id}>
                    {agent.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldError errors={[errors.agent_id]} />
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
