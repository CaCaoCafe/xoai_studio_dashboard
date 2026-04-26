import AIInfo from "@/components/authentication/ai-infomation";
import ForgotPassword from "@/components/authentication/forgot-password";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lấy lại mật khẩu",
};

export default function Page() {
  return (
    <div className="flex w-full">
      <div className="w-full md:max-w-[500px]">
        <ForgotPassword />
      </div>
      <div className="bg-[#F5F5F5] dark:bg-muted flex-1 max-h-screen overflow-auto hidden md:block">
        <AIInfo />
      </div>
    </div>
  );
}
