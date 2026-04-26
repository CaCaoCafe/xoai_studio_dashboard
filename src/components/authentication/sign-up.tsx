"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Checkbox } from "../ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "../ui/form";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-message";
import { useRouter, useSearchParams } from "next/navigation";

const SignUpSchema = z
  .object({
    email: z.string().min(1, "Vui lòng nhập email").email("Email không hợp lệ"),
    fullName: z.string().min(1, "Vui lòng nhập họ tên"),
    password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
    confirmPassword: z.string().min(1, "Vui lòng xác nhận mật khẩu"),
    terms: z.boolean().refine((v) => v === true, {
      message: "Bạn phải đồng ý với Quy ước sử dụng",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Mật khẩu không khớp",
  });

type SignUpValues = z.infer<typeof SignUpSchema>;

export default function SignUpForm() {
  const sp = useSearchParams();
  const redirect = sp.get("redirect") ?? "/";

  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<SignUpValues>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      email: "",
      fullName: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const [isLoading, setIsLoading] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((v) => !v);
  };

  const onSubmit = async (values: SignUpValues) => {
    setIsLoading(true);

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/nguoi-dung/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: values.email,
        ten: values.fullName,
        password: values.password,
      }),
    });
    console.log("Sign up response", res);

    setIsLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const error =
        getErrorMessage(data?.detail) ?? "Có lỗi xảy ra, vui lòng thử lại.";
      toast.error(error);
      return;
    }

    form.reset();

    toast.success("Đăng ký thành công!", {
      description: "Vui lòng kiểm tra email để kích hoạt tài khoản.",
      // action: {
      //   label: "Đăng nhập ngay",
      //   onClick: () => {
      //     window.location.href = "/dang-nhap";
      //   },
      // },
    });
    return router.push(
      "/xac-thuc?email=" +
        encodeURIComponent(values.email) +
        "&flow=dang-ky" +
        "&redirect=" +
        encodeURIComponent(redirect)
    );
  };

  return (
    <div className="flex flex-col gap-10 items-center justify-center min-h-screen w-full px-10">
      <div className="flex flex-col items-center text-center gap-2">
        <p className="text-[45px] font-medium">Đăng ký</p>
        <div className="text-base flex flex-wrap gap-1 justify-center">
          <span>Bạn đã có tài khoản?</span>
          <Link
            href={`/dang-nhap?redirect=${encodeURIComponent(redirect)}`}
            className="text-[#276FFF]"
          >
            Đăng nhập
          </Link>
        </div>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-10"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="gap-0">
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Email"
                    className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
                    // required
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem className="gap-0">
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Họ tên"
                    className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
                    // required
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

          <FormField
            control={form.control}
            name="terms"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="flex gap-2">
                    <Checkbox
                      id="terms"
                      className="border-2 border-[#3D3C3E] rounded-xs mt-1"
                      checked={!!field.value}
                      onCheckedChange={(checked) =>
                        field.onChange(checked === true)
                      }
                    />
                    <div className="text-base font-normal">
                      Bạn xác nhận rằng bạn đã đọc và đồng ý với{" "}
                      <Link href="#" className="text-[#276FFF] underline">
                        Quy ước sử dụng
                      </Link>{" "}
                      của Trợ lý ảo AI.
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full h-12 cursor-pointer"
            disabled={isLoading}
          >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? "Đang đăng ký..." : "Đăng ký"}
          </Button>

          <div className="w-full text-center justify-center text-sm">
            <span className="text-[#1D1B2099] dark:text-muted-foreground">
              Phát triển và vận hành bởi
              <br />
              <strong>Công ty CP Công nghệ và Truyền thông MediaX</strong>
            </span>
          </div>
        </form>
      </Form>
    </div>
  );
}
