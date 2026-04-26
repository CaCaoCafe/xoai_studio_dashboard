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
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error-message";
import { Loader2 } from "lucide-react";
import { sendResetPasswordEmail } from "@/lib/data/quen-mat-khau";

export default function ForgotPassword() {
  const [isOpen, setIsOpen] = useState(false);
  const [countdown, setCountdown] = useState(10);

  const [isSending, setIsSending] = useState(false);
  const [email, setEmail] = useState("");

  const handleSendEmail = async () => {
    if (!email) return toast.error("Vui lòng nhập Email!");
    setIsSending(true);
    try {
      const res = await sendResetPasswordEmail(email);
      console.log(res);
      setIsOpen(true);
      setEmail("");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error.response.data.detail || "Có lỗi xảy ra, vui lòng thử lại."
        )
      );
    } finally {
      setIsSending(false);
    }
  };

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
    <>
      <div className="flex flex-col gap-10 items-center justify-center min-h-screen w-full px-10">
        <div className="flex flex-col items-center text-center gap-2">
          <p className="text-[45px]">Quên mật khẩu</p>
          <p>Nhập địa chỉ Email của bạn để khôi phục mật khẩu</p>
        </div>

        <div className="w-full space-y-10">
          <Input
            type="text"
            placeholder="Email"
            className="h-14 text-base! border border-[#5C555E5C] rounded-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button
            className="w-full h-12! cursor-pointer text-sm"
            disabled={isSending}
            onClick={handleSendEmail}
          >
            {isSending && <Loader2 className="animate-spin" />}
            {isSending ? "Đang xử lý..." : "Gửi email"}
          </Button>
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent
          className="p-10 rounded-3xl max-w-[450px]! gap-6"
          showCloseButton={false}
        >
          <DialogHeader className="text-center justify-center items-center">
            <DialogTitle className="text-[22px]">Thông báo</DialogTitle>
            <DialogDescription className="text-center text-base">
              Chúng tôi đã gửi link đặt lại mật khẩu đến email của bạn. Vui lòng
              kiểm tra email.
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
    </>
  );
}
