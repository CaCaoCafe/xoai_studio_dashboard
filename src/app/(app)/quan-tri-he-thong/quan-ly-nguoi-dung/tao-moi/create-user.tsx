"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Loader2, MoveLeft } from "lucide-react";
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
import { useState } from "react";
import {
  createUser,
  TaoNguoiDungPayload,
  NguoiDung,
} from "@/lib/data/nguoi-dung";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Eye, EyeOff } from "lucide-react";
import { getErrorMessage } from "@/lib/error-message";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import FormControlLabel from "@mui/material/FormControlLabel";

type FormValues = {
  email: string;
  password: string;
  ten: string;
  gioi_tinh: string;
  co_quan_id: string; // agency selection
  chuc_vu: string; // optional
};

export default function CreateUserPage() {
  const form = useForm<FormValues>({
    defaultValues: {
      email: "",
      password: "",
      ten: "",
      gioi_tinh: "",
      co_quan_id: "",
      chuc_vu: "",
    },
  });

  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (values: FormValues) => {
    const payload: TaoNguoiDungPayload = {
      email: values.email,
      password: values.password,
      ten: values.ten,
      // optional only if user selected
      ...(!!values.gioi_tinh ? { gioi_tinh: values.gioi_tinh } : {}),
      ...(!!values.co_quan_id ? { co_quan_id: values.co_quan_id } : {}),
      ...(!!values.chuc_vu ? { chuc_vu: values.chuc_vu } : {}),
    };
    setSubmitting(true);
    try {
      const created = await createUser(payload);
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
                Thêm người dùng mới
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
                {submitting ? "Đang tạo..." : "Tạo người dùng"}
              </Button>
            </div>
          </div>
        </div>
      </SitebarHeader>

      {/* form */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-3xl mx-auto">
          {/* <p className="mb-4 text-lg text-primary font-medium">
            Thông tin người dùng
          </p> */}
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="grid grid-cols-1 gap-6"
            >
              <FormField
                control={form.control}
                name="email"
                rules={{ required: "Vui lòng nhập Email" }}
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormLabel>Email</FormLabel>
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
                    <FormLabel>Mật khẩu</FormLabel>
                    <FormControl>
                      <InputGroup className="rounded md:h-12 border-[#0000003B]">
                        <InputGroupInput
                          placeholder="Mật khẩu"
                          type={showPassword ? "text" : "password"}
                          {...field}
                        />
                        <InputGroupAddon align="inline-end">
                          <InputGroupButton
                            aria-label="toggle password"
                            title="Ẩn/Hiện mật khẩu"
                            size="icon-sm"
                            onClick={() => {
                              setShowPassword((prev) => !prev);
                            }}
                          >
                            {!showPassword ? (
                              <Eye className="size-5" />
                            ) : (
                              <EyeOff className="size-5" />
                            )}
                          </InputGroupButton>
                        </InputGroupAddon>
                      </InputGroup>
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
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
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
                        placeholder="Phòng ban"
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
    </div>
  );
}
