"use client";

import { useRouter, useSearchParams } from "next/navigation";
import OTPImg from "#/images/otp.png";
import Image from "next/image";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-message";
import { mutate } from "swr";
import { resendOTP } from "@/lib/data/nguoi-dung";


export default function VerifyOTPPage() {
  const router = useRouter();
  const sp = useSearchParams();

  const RESEND_TIMEOUT = 60;

  const [value, setValue] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(RESEND_TIMEOUT);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [resending, setResending] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) {
      return;
    }

    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        const nextValue = prev - 1;

        if (nextValue <= 0) {
          return 0;
        }

        return nextValue;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [secondsLeft]);

  const handleResend = async () => {
    if (secondsLeft > 0 || resending) {
      return;
    }

    setResending(true);
    let shouldRestartTimer = false;

    try {
      const res = await resendOTP(email);
      toast.success(res.message || "Đã gửi lại mã OTP!");
      shouldRestartTimer = true;
    } catch (err: any) {
      const message = getErrorMessage(
        err?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại."
      );
      toast.error(message);
    } finally {
      setResending(false);
      if (shouldRestartTimer) {
        setSecondsLeft(RESEND_TIMEOUT);
      }
    }
  };

  const clearCache = () => mutate(() => true, undefined, { revalidate: false });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (value.trim().length < 6) {
      setError("Vui lòng nhập đầy đủ mã xác thực");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: value }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const message =
          (data as { error?: string })?.error ??
          "Có lỗi xảy ra, vui lòng thử lại.";
        setError(message);
        toast.error(OTPErrorMessage(message));
        return;
      }

      clearCache();
      toast.success("Xác thực thành công!");
      router.push(redirect);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  const email = sp.get("email") || "";
  const flow = sp.get("flow") || "";
  const redirect = sp.get("redirect") || "/";

  if (!email || !flow) {
    router.replace("/dang-ky");
    return null;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 items-center justify-center min-h-screen w-full px-10"
    >
      <Image
        src={OTPImg}
        alt="Xác thực OTP"
        className="h-16 w-auto"
        priority
        unoptimized
      />
      <div className="text-center">
        <h1 className="text-2xl font-semibold mb-2">Xác thực OTP</h1>
        <p>
          Vui lòng nhập mã xác thực chúng tôi đã gửi cho bạn qua email. Mã xác
          thực có thời hạn trong{" "}
          <span className="text-primary font-medium">5 phút</span>
        </p>
      </div>

      <InputOTP
        maxLength={6}
        value={value}
        onChange={(value) => {
          setValue(value);
          if (error) setError(null);
        }}
      >
        <InputOTPGroup className="gap-4">
          <InputOTPSlot
            index={0}
            className="border border-[#0000003B] md:py-[13px]! md:px-[7px]! md:text-lg md:h-16 md:w-14 rounded-[6px]"
          />
          <InputOTPSlot
            index={1}
            className="border border-[#0000003B] md:py-[13px]! md:px-[7px]! md:text-lg md:h-16 md:w-14 rounded-[6px]"
          />
          <InputOTPSlot
            index={2}
            className="border border-[#0000003B] md:py-[13px]! md:px-[7px]! md:text-lg md:h-16 md:w-14 rounded-[6px]"
          />
          <InputOTPSlot
            index={3}
            className="border border-[#0000003B] md:py-[13px]! md:px-[7px]! md:text-lg md:h-16 md:w-14 rounded-[6px]"
          />
          <InputOTPSlot
            index={4}
            className="border border-[#0000003B] md:py-[13px]! md:px-[7px]! md:text-lg md:h-16 md:w-14 rounded-[6px]"
          />
          <InputOTPSlot
            index={5}
            className="border border-[#0000003B] md:py-[13px]! md:px-[7px]! md:text-lg md:h-16 md:w-14 rounded-[6px]"
          />
        </InputOTPGroup>
      </InputOTP>

      {error && (
        <p className=" text-sm text-red-500 text-center max-w-md">
          {OTPErrorMessage(error)}
        </p>
      )}

      <div className="-mt-4 flex flex-col md:flex-row items-center gap-1">
        <p>Bạn chưa nhận được mã?</p>
        <Button
          type="button"
          variant="ghost"
          className="px-2!"
          disabled={secondsLeft > 0 || submitting || resending}
          onClick={handleResend}
        >
          {resending && <Loader2 className="animate-spin" />}
          {secondsLeft > 0 ? `Gửi lại ngay (${secondsLeft}s)` : "Gửi lại ngay"}
        </Button>
      </div>

      <Button
        type="submit"
        disabled={submitting || value.trim().length < 6}
        className="-mt-2 w-full"
      >
        {submitting && <Loader2 className="animate-spin" />}
        {submitting ? "Đang xác thực..." : "Xác nhận"}
      </Button>
    </form>
  );
}

function OTPErrorMessage(err: string) {
  if (err === "INVALID_CREDENTIALS")
    return "Mã OTP không chính xác hoặc đã hết hạn.";

  return getErrorMessage(err);
}
