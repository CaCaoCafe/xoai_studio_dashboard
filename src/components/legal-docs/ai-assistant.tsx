"use client";

import { SendHorizonal } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import Image from "next/image";
import AIAvt from "#/images/Sparkle AI.svg";
import { cn } from "@/lib/utils";

interface AiAssistantProps {
  className?: string;
}

export default function AiAssistant({ className }: AiAssistantProps) {
  return (
    <div
      className={cn(
        "bg-[#FDF8F7] rounded-2xl p-4 flex flex-col justify-between gap-4 w-full h-[740px]",
        className
      )}
    >
      <h1 className="text-[22px]">Trợ lý ảo AI</h1>
      <div className="flex-1 flex flex-col gap-2 items-center justify-center">
        <div className="bg-[#FFEEE0] rounded-full size-10 flex items-center justify-center">
          <Image src={AIAvt} alt="AI Assistant Avatar" priority />
        </div>
        <p className="font-medium">Tôi giúp được gì cho bạn?</p>
      </div>
      <div className="relative">
        <Input
          type="text"
          placeholder="Đặt câu hỏi..."
          className="w-full py-2.5 pl-4 pr-14 rounded-full border h-[52px] text-base"
        />

        <Button
          className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full size-8! bg-[#CC5F33] hover:bg-[#CC5F33]/90 text-white"
          size="icon"
        >
          <SendHorizonal className="size-4!" />
        </Button>
      </div>
    </div>
  );
}
