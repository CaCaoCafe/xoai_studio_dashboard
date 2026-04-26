import AIInfo from "@/components/authentication/ai-infomation";
import SignInForm from "@/components/authentication/sign-in";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Đăng nhập",
};

export default function Page() {
  return (
    <Suspense>
      <div className="flex w-full">
        <div className="w-full md:max-w-[500px]">
          <SignInForm />
        </div>
        <div className="bg-[#F5F5F5] dark:bg-muted flex-1 max-h-screen overflow-auto hidden md:block">
          <AIInfo />
        </div>
      </div>
    </Suspense>
  );
}
