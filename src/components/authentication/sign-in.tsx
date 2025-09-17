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

export default function SignInForm() {
  const router = useRouter();
  const sp = useSearchParams();
  const redirect = sp.get("redirect") ?? "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    setSubmitting(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data?.error ?? "Có lỗi xảy ra, vui lòng thử lại.");
      
      toast.error(error);
      return;
    }
    router.push(redirect);
    router.refresh();
  }
  // console.log(error);

  return (
    <div className="flex flex-col gap-10 items-center justify-center min-h-screen w-full px-10">
      <div className="flex flex-col items-center text-center gap-2">
        <p className="text-[45px]">Đăng nhập</p>
        <div className="text-base flex flex-wrap gap-1 justify-center">
          <span>Bạn chưa có tài khoản?</span>
          <Link href="/dang-ky" className="text-[#276FFF]">
            Đăng ký
          </Link>
        </div>
      </div>
      <form onSubmit={onSubmit}>
        <div className="w-full space-y-10">
          <Input
            type="text"
            // type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
            required
          />

          <div className="relative flex items-center">
            <Input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword ? "text" : "password"}
              placeholder="Mật khẩu"
              className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
              required
            />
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

          <div className="flex flex-wrap justify-between items-center">
            <div className="flex items-center gap-3">
              <Checkbox
                id="remember-me"
                className="border-2 border-[#3D3C3E] rounded-xs"
                checked
              />
              <Label htmlFor="remember-me" className="text-base font-normal">
                Ghi nhớ
              </Label>
            </div>

            <Link
              href="/quen-mat-khau"
              className="text-sm text-[#276FFF] underline"
            >
              Quên mật khẩu?
            </Link>
          </div>

          <Button
            disabled={submitting}
            className="rounded-full bg-[#CC5F33] w-full h-12 hover:bg-[#CC5F33]/90 cursor-pointer"
          >
            {submitting && <Loader2 className="animate-spin" />}
            {submitting ? "Đang đăng nhập..." : "Đăng nhập"}
          </Button>

          <div className="w-full text-center justify-center text-sm">
            <span className="text-[#1D1B2099]">
              Phát triển và vận hành bởi{" "}
              <strong className="text-black">
                AI Luật - Trợ lý AI LuatVietnam.vn
              </strong>
            </span>
          </div>
        </div>
      </form>
    </div>
  );
}
