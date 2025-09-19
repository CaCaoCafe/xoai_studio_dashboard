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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { useEffect, useState } from "react";
import { createUser, TaoNguoiDungPayload } from "@/lib/data/nguoi-dung";
import { getAllAgencies, CoQuan } from "@/lib/data/co-quan";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-message";

type FormValues = {
  email: string;
  password: string;
  ten: string;
  gioi_tinh?: string;
  co_quan_id?: string; // agency selection
  chuc_vu?: string; // optional
};

export default function AddNewUserDialog() {
  const form = useForm<FormValues>({
    defaultValues: {
      email: "",
      password: "",
      ten: "",
      gioi_tinh: undefined,
      co_quan_id: undefined,
      chuc_vu: "",
    },
  });

  const [agencies, setAgencies] = useState<CoQuan[]>([]);
  const [loadingAgencies, setLoadingAgencies] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    setLoadingAgencies(true);
    getAllAgencies()
      .then((res) => {
        if (active) setAgencies(res.items);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingAgencies(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const onSubmit = async (values: FormValues) => {
    const payload: TaoNguoiDungPayload = {
      email: values.email,
      password: values.password,
      ten: values.ten,
      // optional only if user selected
      ...(values.gioi_tinh ? { gioi_tinh: values.gioi_tinh } : {}),
      ...(values.co_quan_id ? { co_quan_id: values.co_quan_id } : {}),
      ...(values.chuc_vu ? { chuc_vu: values.chuc_vu } : {}),
    };
    setSubmitting(true);
    try {
      await createUser(payload);
      toast.success("Tạo người dùng thành công");
      form.reset();
    } catch (e: any) {
      const message = getErrorMessage(
        e.response.data.detail || "Có lỗi xảy ra, vui lòng thử lại."
      );
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="rounded-full">Thêm người dùng</Button>
      </DialogTrigger>
      <DialogContent
        // className="md:min-w-[50%]"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="text-primary">Thêm người dùng</DialogTitle>
          <DialogDescription className="hidden">
            Thêm người dùng mới vào hệ thống
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="grid grid-cols-1 gap-4"
          >
            <FormField
              control={form.control}
              name="email"
              rules={{ required: "Vui lòng nhập Email" }}
              render={({ field }) => (
                <FormItem className="gap-1">
                  <FormControl>
                    <Input
                      placeholder="Email"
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
              name="password"
              rules={{ required: "Vui lòng nhập mật khẩu" }}
              render={({ field }) => (
                <FormItem className="gap-1">
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Mật khẩu"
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
              name="ten"
              rules={{ required: "Vui lòng nhập họ và tên" }}
              render={({ field }) => (
                <FormItem className="gap-1">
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
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <SelectTrigger className="w-full md:h-12! rounded border-[#0000003B]">
                        <SelectValue placeholder="Giới tính" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Nam">Nam</SelectItem>
                        <SelectItem value="Nữ">Nữ</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="chuc_vu"
              render={({ field }) => (
                <FormItem>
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
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={loadingAgencies || agencies.length === 0}
                    >
                      <SelectTrigger className="w-full md:h-12! rounded border-[#0000003B]">
                        <SelectValue
                          placeholder={
                            loadingAgencies
                              ? "Đang tải..."
                              : agencies.length === 0
                              ? "Vui lòng tạo cơ quan"
                              : "Cơ quan"
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {agencies.map((a) => (
                          <SelectItem key={a.id} value={a.id}>
                            {a.ten_co_quan}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="">
              <Button
                type="submit"
                className="rounded-full min-w-[218px]"
                disabled={submitting}
              >
                {submitting ? "Đang tạo..." : "Tạo người dùng"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
