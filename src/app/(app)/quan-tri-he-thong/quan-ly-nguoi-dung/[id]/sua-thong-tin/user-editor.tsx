"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { getUserById } from "@/lib/data/nguoi-dung";
import { getErrorMessage } from "@/lib/error-message";
import { Loader, MoveLeft } from "lucide-react";
import useSWR from "swr";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CoQuanSelector } from "@/components/selectors/co-quan-selector";
import { useForm } from "react-hook-form";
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
  NguoiDung,
} from "@/lib/data/nguoi-dung";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";

type FormValues = {
  ten: string;
  gioi_tinh: string;
  co_quan_id: string;
  chuc_vu: string;
};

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
    defaultValues: {
      ten: "",
      gioi_tinh: "",
      co_quan_id: "",
      chuc_vu: "",
    },
  });

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (data) {
      form.reset({
        ten: data.ten || "",
        gioi_tinh: data.gioi_tinh || "",
        co_quan_id: data.co_quan?.id || "",
        chuc_vu: data.chuc_vu || "",
      });
    }
  }, [data, form]);

  const onSubmit = async (values: FormValues) => {
    const payload: CapNhatNguoiDungPayload = {
      ten: values.ten,
      ...(!!values.gioi_tinh ? { gioi_tinh: values.gioi_tinh } : {}),
      ...(!!values.co_quan_id ? { co_quan_id: values.co_quan_id } : {}),
      ...(!!values.chuc_vu ? { chuc_vu: values.chuc_vu } : {}),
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
      <div className="h-full flex gap-2 items-center justify-center">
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
      <div className="h-full flex gap-2 items-center justify-center">
        <Loader className="animate-spin" />
        <span className="text-lg">Đang tải dữ liệu...</span>
      </div>
    );
  }

  return (
    <>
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
                rules={{ required: "Vui lòng nhập họ và tên" }}
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormLabel>Họ và tên</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Họ và tên"
                        className="rounded md:h-12 border-[#0000003B]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gioi_tinh"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Giới tính</FormLabel>
                    <Select
                      key={data?.gioi_tinh}
                      onValueChange={field.onChange}
                      defaultValue={data?.gioi_tinh || undefined}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full md:h-12! rounded border-[#0000003B]">
                          <SelectValue placeholder="Giới tính" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Nam">Nam</SelectItem>
                        <SelectItem value="Nữ">Nữ</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="chuc_vu"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Chức vụ</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Chức vụ"
                        className="rounded md:h-12 border-[#0000003B]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="co_quan_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phòng ban</FormLabel>
                    <FormControl>
                      <CoQuanSelector
                        value={field.value}
                        onValueChange={field.onChange}
                        placeholder={data?.co_quan?.ten_co_quan || "-"}
                        searchPlaceholder="Tìm kiếm phòng ban..."
                        emptyText="Không tìm thấy phòng ban."
                        triggerClassName="md:h-12 rounded border-[#0000003B] font-normal!"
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
    </>
  );
}
