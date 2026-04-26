import AIInfo from "@/components/authentication/ai-infomation";
import SignUpForm from "@/components/authentication/sign-up";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Đăng ký tài khoản",
};

export default function Page() {
  return (
    <Suspense>
      <div className="flex w-full">
        <div className="w-full md:max-w-[500px] py-10">
          <SignUpForm />
        </div>
        <div className="bg-[#F5F5F5] dark:bg-muted flex-1 hidden md:block">
          <AIInfo />
        </div>
      </div>
    </Suspense>
  );
}
