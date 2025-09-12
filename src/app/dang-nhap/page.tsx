import AIInfo from "@/components/authentication/ai-infomation";
import SignInForm from "@/components/authentication/sign-in";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đăng nhập",
};

export default function Page() {
  return (
    <div className="flex w-full">
      <div className="w-full md:max-w-[500px]">
        <SignInForm />
      </div>
      <div className="bg-[#F9F5F4] flex-1 max-h-screen overflow-auto hidden md:block">
        <AIInfo />
      </div>
    </div>
  );
}
