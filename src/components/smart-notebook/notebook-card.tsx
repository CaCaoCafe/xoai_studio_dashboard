"use client";

import { EllipsisVertical, UserRound } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import NotoBook from "#/images/open-book.svg";
import Image from "next/image";

interface NotebookCardProps {
  user: {
    name: string;
    position: string;
  };
  title: string;
  description: string;
}

export function NotebookCard({ user, title, description }: NotebookCardProps) {
  return (
    <div className="relative py-4 px-[14px] bg-[#FBF4F2] rounded-2xl hover:shadow-lg transition-shadow duration-200">
      <Button
        size="icon"
        className={cn(
          "rounded-full bg-[#DEDEDE] hover:bg-[#DEDEDE]/90 size-6 text-black cursor-pointer",
          "absolute top-4 right-[14px]"
        )}
      >
        <EllipsisVertical className="size-4!" />
      </Button>

      <div className="flex items-start gap-3 mb-[26px]">
        <div className="rounded-full bg-[#DEDEDE] size-6 flex items-center justify-center p-1">
          <UserRound className="size-4" />
        </div>
        <div className="flex flex-col">
          <span className="font-medium text-base">{user.name}</span>
          <span className="text-xs">{user.position}</span>
        </div>
      </div>

      <Image
        src={NotoBook}
        alt="Notebook"
        className="size-12 mb-[26px]"
        priority
      />

      <h3 className="text-sm font-semibold mb-2 text-[#CC5F33]">{title}</h3>
      <p className="text-sm text-[#00000099]">{description}</p>
    </div>
  );
}
