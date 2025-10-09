import AIInfo from "@/components/authentication/ai-infomation";
import SignInForm from "@/components/authentication/sign-in";
import { Metadata } from "next";
import { Suspense } from "react";
import VerifyOTPPage from "./verify-otp";

export const metadata: Metadata = {
  title: "Xác thực tài khoản",
};

export default function Page() {
  return (
    <Suspense>
      <div className="flex w-full">
        <div className="w-full md:max-w-[500px]">
          <VerifyOTPPage />
        </div>
        <div className="bg-[#F9F5F4] flex-1 max-h-screen overflow-auto hidden md:block">
          <AIInfo />
        </div>
      </div>
    </Suspense>
  );
}
