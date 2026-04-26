"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { HomeIcon, Eye, EyeOff, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { getErrorMessage } from "@/lib/error-message";
import { changePassword } from "@/lib/data/quen-mat-khau";

const ChangePassSchema = z
  .object({
    oldPassword: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
    newPassword: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
    confirmNewPassword: z.string().min(1, "Vui lòng xác nhận mật khẩu"),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    path: ["confirmNewPassword"],
    message: "Mật khẩu không khớp",
  })
  .refine((data) => data.newPassword !== data.oldPassword, {
    path: ["newPassword"],
    message: "Mật khẩu mới phải khác mật khẩu cũ",
  });

type ChangePassValues = z.infer<typeof ChangePassSchema>;

export default function ChangePassword() {
  const router = useRouter();

  const form = useForm<ChangePassValues>({
    resolver: zodResolver(ChangePassSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const [submitting, setSubmitting] = useState(false);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  async function onSubmit(values: ChangePassValues) {
    setSubmitting(true);
    try {
      await changePassword({
        old_password: values.oldPassword,
        new_password: values.newPassword,
        confirm_new_password: values.confirmNewPassword,
      });
      toast.success("Đổi mật khẩu thành công!", {
        description: "Vui lòng đăng nhập lại.",
      });

      try {
        await fetch("/api/logout", { method: "POST" });
      } catch {}
      router.replace("/dang-nhap");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail ||
            "Có lỗi xảy ra, vui lòng thử lại sau."
        )
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="p-4 w-full h-screen flex flex-col items-center justify-center">
      <div className="-mt-14 flex flex-col gap-3">
        <Button
          asChild
          variant="secondary"
          className="text-primary bg-[#F9D5D3] hover:bg-[#F9D5D3] hover:text-primary px-6! py-2.5! w-fit"
        >
          <Link href="/">
            <HomeIcon />
            Quay lại trang chủ
          </Link>
        </Button>

        <h1 className="mt-2 text-[28px] font-medium">Đổi mật khẩu</h1>
        <p>
          Hãy tạo một mật khẩu thật mạnh để bảo vệ tài khoản. <br />
          Mật khẩu cần có ít nhất 6 ký tự.
        </p>

        <div className="border rounded-2xl p-4 md:min-w-lg">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="w-full space-y-5"
            >
              {/* Old password */}
              <FormField
                control={form.control}
                name="oldPassword"
                render={({ field }) => (
                  <FormItem className="gap-0">
                    <div className="relative flex items-center">
                      <FormControl>
                        <Input
                          type={showOldPassword ? "text" : "password"}
                          placeholder="Mật khẩu cũ"
                          className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
                          {...field}
                        />
                      </FormControl>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute right-2 top-1/2 -translate-y-1/2"
                        onClick={() => setShowOldPassword((v) => !v)}
                        type="button"
                      >
                        {showOldPassword ? (
                          <EyeOff className="size-6" />
                        ) : (
                          <Eye className="size-6" />
                        )}
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* New password */}
              <FormField
                control={form.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem className="gap-0">
                    <div className="relative flex items-center">
                      <FormControl>
                        <Input
                          type={showNewPassword ? "text" : "password"}
                          placeholder="Mật khẩu mới"
                          className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
                          {...field}
                        />
                      </FormControl>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute right-2 top-1/2 -translate-y-1/2"
                        onClick={() => setShowNewPassword((v) => !v)}
                        type="button"
                      >
                        {showNewPassword ? (
                          <EyeOff className="size-6" />
                        ) : (
                          <Eye className="size-6" />
                        )}
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Confirm new password */}
              <FormField
                control={form.control}
                name="confirmNewPassword"
                render={({ field }) => (
                  <FormItem className="gap-0">
                    <div className="relative flex items-center">
                      <FormControl>
                        <Input
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Nhập lại mật khẩu mới"
                          className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
                          {...field}
                        />
                      </FormControl>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute right-2 top-1/2 -translate-y-1/2"
                        onClick={() => setShowConfirmPassword((v) => !v)}
                        type="button"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="size-6" />
                        ) : (
                          <Eye className="size-6" />
                        )}
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="md:w-fit md:float-end"
                disabled={submitting}
              >
                {submitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {submitting ? "Đang xử lý..." : "Đổi mật khẩu"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
