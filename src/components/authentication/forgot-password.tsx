"use client";

import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

export default function ForgotPassword() {
  const [isOpen, setIsOpen] = useState(false);
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isOpen && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
    } else if (isOpen && countdown === 0) {
      setIsOpen(false);
      setCountdown(10);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isOpen, countdown]);

  return (
    <div className="flex flex-col gap-10 items-center justify-center min-h-screen w-full px-10">
      <div className="flex flex-col items-center text-center gap-2">
        <p className="text-[45px]">Quên mật khẩu</p>
        <p>*Nhập địa chỉ Email của bạn để khôi phục mật khẩu</p>
      </div>

      <div className="w-full space-y-10">
        <Input
          type="text"
          placeholder="Email"
          className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
          required
        />
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger className="rounded-full bg-[#CC5F33] w-full h-12 hover:bg-[#CC5F33]/90 cursor-pointer text-white text-sm">
            Gửi mật khẩu
          </DialogTrigger>
          <DialogContent
            className="p-10 rounded-3xl max-w-[450px]! gap-6"
            showCloseButton={false}
          >
            <DialogHeader className="text-center justify-center items-center">
              <DialogTitle className="text-[22px]">Thông báo</DialogTitle>
              <DialogDescription className="text-center text-base text-black">
                Chúng tôi đã gửi link reset mật khẩu đến email của bạn. Vui lòng
                kiểm tra email.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter>
              <DialogClose asChild>
                <Button className="bg-[#B3261E] hover:bg-[#B3261E]/80 min-h-12 rounded-full w-full cursor-pointer">
                  Đóng ({countdown}s)
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        {/* <Button className="rounded-full bg-[#CC5F33] w-full h-12 hover:bg-[#CC5F33]/90 cursor-pointer">
          Gửi mật khẩu
        </Button> */}
        {/* <div className="w-full text-center justify-center text-sm">
          <span className="text-[#1D1B2099]">
            Phát triển và vận hành bởi{" "}
            <strong className="text-black">
              AI Luật - Trợ lý AI LuatVietnam.vn
            </strong>
          </span>
        </div> */}
      </div>
    </div>
  );
}
