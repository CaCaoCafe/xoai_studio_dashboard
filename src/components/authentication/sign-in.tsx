"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "../ui/form";
import { getErrorMessage } from "@/lib/error-message";
import { mutate } from "swr";

export default function SignInForm() {
  const router = useRouter();
  const sp = useSearchParams();
  const redirect = sp.get("redirect") ?? "/";

  const SignInSchema = z.object({
    email: z.string().min(1, "Vui lòng nhập email"),
    password: z.string().min(1, "Vui lòng nhập mật khẩu"),
  });

  type SignInValues = z.infer<typeof SignInSchema>;

  const form = useForm<SignInValues>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const clearCache = () => mutate(() => true, undefined, { revalidate: false });

  async function onSubmit(values: SignInValues) {
    setSubmitting(true);
    setError(null);

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: values.email, password: values.password }),
    });

    setSubmitting(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const message = data?.error ?? "Có lỗi xảy ra, vui lòng thử lại.";
      setError(message);
      // console.log(message);
      toast.error(getErrorMessage(message));
      return;
    }
    router.push(redirect);
    clearCache();
    router.refresh();
  }
  // console.log(error);

  return (
    <div className="flex flex-col gap-10 items-center justify-center min-h-screen w-full px-10">
      <div className="flex flex-col items-center text-center gap-2 font-medium">
        <p className="text-[45px]">Đăng nhập</p>
        <div className="text-base flex flex-wrap gap-1 justify-center">
          <span>Bạn chưa có tài khoản?</span>
          <Link
            href={`/dang-ky?redirect=${encodeURIComponent(redirect)}`}
            className="text-[#276FFF]"
          >
            Đăng ký
          </Link>
        </div>
      </div>
      <Form {...form}>
        <form className="w-full" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="w-full space-y-10">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="gap-0">
                  <FormControl>
                    <Input
                      type="text"
                      // type="email"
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

            <div className="flex flex-wrap justify-end items-center">
              {/* <div className="flex items-center gap-3">
                <Checkbox
                  id="remember-me"
                  className="border-2 border-[#3D3C3E] rounded-xs"
                  // checked
                  defaultChecked
                />
                <Label htmlFor="remember-me" className="text-base font-normal">
                  Ghi nhớ
                </Label>
              </div> */}

              <Link
                href="/quen-mat-khau"
                className="text-sm text-[#276FFF] underline"
              >
                Quên mật khẩu?
              </Link>
            </div>

            <Button
              disabled={submitting}
              className="w-full h-12 cursor-pointer"
            >
              {submitting && <Loader2 className="animate-spin" />}
              {submitting ? "Đang đăng nhập..." : "Đăng nhập"}
            </Button>

            <div className="w-full text-center justify-center text-sm">
              <span className="text-[#1D1B2099] dark:text-muted-foreground">
                Phát triển và vận hành bởi
                <br />
                <strong>
                  Công ty CP Công nghệ và Truyền thông MediaX
                </strong>
              </span>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
