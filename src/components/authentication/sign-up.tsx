"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Eye, EyeOff } from "lucide-react";
import { Checkbox } from "../ui/checkbox";

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  
  const handleSignUp = async () => {
    // const session = await getSession();
    // console.log(session);
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="flex flex-col gap-10 items-center justify-center min-h-screen w-full px-10">
      <div className="flex flex-col items-center text-center gap-2">
        <p className="text-[45px]">Đăng ký</p>
        <div className="text-base flex flex-wrap gap-1 justify-center">
          <span>Bạn đã có tài khoản?</span>
          <Link href="/dang-nhap" className="text-[#276FFF]">
            Đăng nhập
          </Link>
        </div>
      </div>

      <div className="w-full space-y-10">
        <Input
          type="text"
          placeholder="Email"
          className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
          required
        />

        <Input
          type="text"
          placeholder="Họ tên"
          className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
          required
        />

        {/* <Input
          type="text"
          placeholder="Số điện thoại"
          className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
          required
        /> */}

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

        <div className="relative flex items-center">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Nhập lại mật khẩu"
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

        <div className="flex items-center gap-3">
          <Checkbox
            id="terms"
            className="border-2 border-[#3D3C3E] rounded-xs"
          />
          <div className="text-base font-normal">
            Bạn xác nhận rằng bạn đã đọc và đồng ý với{" "}
            <Link href="#" className="text-[#276FFF] underline">
              Quy ước sử dụng
            </Link>{" "}
            của Trợ lý ảo AI.
          </div>
        </div>

        <Button className="rounded-full bg-[#CC5F33] w-full h-12 hover:bg-[#CC5F33]/90 cursor-pointer"
          onClick={handleSignUp}>
          Đăng ký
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
