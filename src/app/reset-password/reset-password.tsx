"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { decodeJwtPayload } from "@/lib/jwt";
import { CircleXIcon, Eye, EyeOff, HomeIcon, Loader2 } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  resetPassword,
  sendResetPasswordEmail,
} from "@/lib/data/quen-mat-khau";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-message";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ResetPasswordProps {
  token: string;
}

const ResetPassSchema = z
  .object({
    password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
    confirmPassword: z.string().min(1, "Vui lòng xác nhận mật khẩu"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Mật khẩu không khớp",
  });

type SignUpValues = z.infer<typeof ResetPassSchema>;

export default function ResetPassword({ token }: ResetPasswordProps) {
  const email = decodeJwtPayload(token).sub;

  const router = useRouter();
  const form = useForm<SignUpValues>({
    resolver: zodResolver(ResetPassSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [isSending, setIsSending] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  async function onSubmit(values: SignUpValues) {
    setSubmitting(true);
    if (isExpired(token)) {
      setSubmitting(false);
      return router.refresh();
    }
    try {
      await resetPassword({
        token,
        new_password: values.password,
        confirm_new_password: values.confirmPassword,
      });
      toast.success("Đặt lại mật khẩu thành công!", {
        description: "Vui lòng đăng nhập lại.",
      });
      try {
        await fetch("/api/logout", { method: "POST" });
      } catch {}
      router.replace("/dang-nhap");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error.response.data.detail || "Có lỗi xảy ra, vui lòng thử lại sau."
        )
      );
    } finally {
      setSubmitting(false);
    }
  }

  const handleResendEmail = async () => {
    if (!email) {
      return toast.error("Không tìm thấy email trong liên kết.", {
        description: "Vui lòng thử lại",
      });
    }
    setIsSending(true);
    try {
      await sendResetPasswordEmail(email);
      setIsOpen(true);
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại."
        )
      );
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (isOpen && countdown > 0) {
      timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    } else if (isOpen && countdown === 0) {
      setIsOpen(false);
      setCountdown(10);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isOpen, countdown]);

  if (isExpired(token)) {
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

          <div className="border rounded-2xl p-4 md:min-w-lg flex flex-col gap-4">
            <CircleXIcon className="text-destructive size-7" />
            <p className="text-xl">Link đã hết hạn, vui lòng thử lại.</p>
            <Button
              className="md:w-fit md:self-end"
              onClick={handleResendEmail}
              disabled={isSending}
            >
              {isSending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSending ? "Đang xử lý..." : "Gửi lại email xác nhận"}
            </Button>
          </div>

          {/* Success dialog */}
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent
              className="p-10 rounded-3xl max-w-[450px]! gap-6"
              showCloseButton={false}
            >
              <DialogHeader className="text-center justify-center items-center">
                <DialogTitle className="text-[22px]">Thông báo</DialogTitle>
                <DialogDescription className="text-center text-base">
                  Chúng tôi đã gửi link đặt lại mật khẩu đến email của bạn. Vui
                  lòng kiểm tra email.
                </DialogDescription>
              </DialogHeader>

              <DialogFooter>
                <DialogClose asChild>
                  <Button className="bg-[#B3261E] hover:bg-[#B3261E]/80 min-h-12 w-full cursor-pointer">
                    Đóng ({countdown}s)
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    );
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
        <h1 className="mt-2 text-[28px] font-medium">Đặt lại mật khẩu</h1>
        <p className="">
          Hãy tạo một mật khẩu thật mạnh để bảo vệ tài khoản. <br />
          Mật khẩu cần có ít nhất 6 ký tự.
        </p>
        <div className="border rounded-2xl p-4 md:min-w-lg">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="w-full space-y-5"
            >
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="gap-0">
                    <div className="relative flex items-center">
                      <FormControl>
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Mật khẩu"
                          className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
                          // required
                          {...field}
                        />
                      </FormControl>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute right-2 top-1/2 -translate-y-1/2"
                        onClick={togglePasswordVisibility}
                        type="button"
                      >
                        {showPassword ? (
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

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem className="gap-0">
                    <div className="relative flex items-center">
                      <FormControl>
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Nhập lại mật khẩu"
                          className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
                          // required
                          {...field}
                        />
                      </FormControl>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute right-2 top-1/2 -translate-y-1/2"
                        onClick={togglePasswordVisibility}
                        type="button"
                      >
                        {showPassword ? (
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
                {submitting ? "Đang xử lý..." : "Lưu mật khẩu"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}

function isExpired(token: string): boolean {
  if (!token) return true;
  const decoded = decodeJwtPayload(token);
  if (!decoded.exp) return true;
  const now = Date.now() / 1000;
  return now >= decoded.exp;
}
