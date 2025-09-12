"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Eye, EyeOff } from "lucide-react";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";

export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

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

      <div className="w-full space-y-10">
        <Input
          type="text"
          placeholder="Tên tài khoản hoặc Email"
          className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
          required
        />

        <div className="relative flex items-center">
          <Input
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
            <Checkbox id="remember-me" className="border-2 border-[#3D3C3E] rounded-xs" />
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

        <Button className="rounded-full bg-[#CC5F33] w-full h-12 hover:bg-[#CC5F33]/90 cursor-pointer">
          Đăng nhập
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
    </div>
  );
}
