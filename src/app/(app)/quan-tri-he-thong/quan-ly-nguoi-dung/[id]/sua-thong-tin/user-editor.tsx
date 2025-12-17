"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { getUserById } from "@/lib/data/nguoi-dung";
import { getErrorMessage } from "@/lib/error-message";
import { Loader, MoveLeft } from "lucide-react";
import useSWR from "swr";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
  FormLabel,
} from "@/components/ui/form";
import { useState, useEffect } from "react";
import {
  updateUser,
  CapNhatNguoiDungPayload,
} from "@/lib/data/nguoi-dung";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";

const UserEditorSchema = z.object({
  ten: z
    .string()
    .min(1, "Vui lòng nhập tên")
    .max(100, "Tên tối đa 100 ký tự"),
});

type FormValues = z.infer<typeof UserEditorSchema>;

interface UserEditorProps {
  id: string;
}

export default function UserEditor({ id }: UserEditorProps) {
  const router = useRouter();
  const { data, error, isLoading, mutate } = useSWR(
    ["nguoi-dung", id],
    ([, id]) => getUserById(id),
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(UserEditorSchema),
    defaultValues: {
      ten: "",
    },
  });

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (data) {
      form.reset({
        ten: data.ten || "",
      });
    }
  }, [data, form]);

  const onSubmit = async (values: FormValues) => {
    const payload: CapNhatNguoiDungPayload = {
      ten: values.ten,
    };
    setSubmitting(true);
    try {
      await updateUser(id, payload);
      toast.success("Cập nhật thông tin thành công");
      // mutate();
      router.push(`/quan-tri-he-thong/quan-ly-nguoi-dung/${id}`);
      // window.location.href = `/quan-tri-he-thong/quan-ly-nguoi-dung/${id}`;
    } catch (e: any) {
      const message = getErrorMessage(
        e.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại."
      );
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (error) {
    return (
      <div className="h-full flex gap-2 items-center justify-center bg-background rounded-t-xl">
        <span className="text-lg">
          {getErrorMessage(
            (error as any)?.response?.data?.detail ||
              "Có lỗi xảy ra, vui lòng thử lại."
          )}
        </span>
      </div>
    );
  }

  if (isLoading || !data) {
    return (
      <div className="h-full flex gap-2 items-center justify-center bg-background rounded-t-xl">
        <Loader className="animate-spin" />
        <span className="text-lg">Đang tải dữ liệu...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 bg-background rounded-t-xl">
      <SitebarHeader showTrigger={false}>
        <div className="grid grid-cols-1 gap-3 w-full">
          <div className="flex flex-col md:flex-row gap-1 w-full justify-between">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <Button variant="ghost" size="icon" asChild>
                <a href=".">
                  <MoveLeft className="size-5" />
                </a>
              </Button>
              <h1 className="text-xl font-medium line-clamp-1">
                Chỉnh sửa thông tin
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button variant="outline" className="border-[#0000003B]" asChild>
                <a href=".">Hủy bỏ</a>
              </Button>
              <Button
                onClick={() => {
                  form.handleSubmit(onSubmit)();
                }}
                disabled={submitting}
              >
                {submitting && <Spinner />}
                {submitting ? "Đang xử lý..." : "Lưu thay đổi"}
              </Button>
            </div>
          </div>
        </div>
      </SitebarHeader>

      {/* form */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-3xl mx-auto">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="grid grid-cols-1 gap-6"
              key={data?.id}
            >
              <FormField
                control={form.control}
                name="ten"
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormLabel>Tên</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Tên"
                        className="md:h-12 border-[#0000003B]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
