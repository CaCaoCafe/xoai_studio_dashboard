"use client";

import { Button } from "@/components/ui/button";
import { ArrowDownToLine } from "lucide-react";

interface DraftCardProps {
  id: string;
  title: string;
  updatedAt: string;
  status: string;
}
export default function DraftCard({
  id,
  title,
  updatedAt,
  status,
}: DraftCardProps) {
  return (
    <div className="flex items-center justify-between w-full min-h-[108px]">
      <span className="text-base py-2 px-4 h-full flex items-center">{id}</span>
      <div className="flex-1 p-4">
        <h2 className="text-base font-medium line-clamp-2">{title}</h2>
        <div className="mt-2 flex flex-col lg:flex-row gap-1 lg:gap-6 text-[#1D1B2099] text-sm lg:items-center">
          <p>
            Ngày cập nhật: <span className="text-[#CC5F33]">{updatedAt}</span>
          </p>
          <p>
            Trạng thái: <span className="text-[#CC5F33]">{status}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center h-full px-4 py-2">
        <Button size="icon" className="bg-transparent hover:bg-[#CC5F33]/25 cursor-pointer">
          <ArrowDownToLine className="text-[#CC5F33] size-6!" />
        </Button>
      </div>
    </div>
  );
}
