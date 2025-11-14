"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { errorLogs } from "@/lib/mock_data/mock_agent_logs";
import { AlertCircle, CheckCircle2, ChevronLeft, LogOut } from "lucide-react";
import Link from "next/link";
import ErrImg from "#/images/err-cap.png";
import Image from "next/image";

interface ErrorDetailProps {
  id: string;
}

export default function ErrorDetail({ id }: ErrorDetailProps) {
  const error = errorLogs.find((log) => log.id === id);
  const getZaloBadgeIcon = (statusCode: string) => {
    switch (statusCode) {
      case "zalo-alive":
        return <CheckCircle2 className="size-4.5! text-green-500" />;
      case "zalo-logout":
        return <LogOut className="size-4.5! text-destructive" />;
      default:
        return <AlertCircle className="size-4.5! text-yellow-600" />;
    }
  };
  return (
    <div className="flex-1 bg-background rounded-t-xl p-2">
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon-lg" asChild>
          <Link href=".">
            <ChevronLeft className="size-6" />
          </Link>
        </Button>
        <span className="text-[22px]">{id}</span>
      </div>

      <div className="px-2 flex gap-4 mt-2 items-start">
        <Avatar className="rounded-none size-[68px]">
          <AvatarImage src="/images/user-avt.svg" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="flex flex-col gap-1">
            <div className="w-full flex flex-wrap items-center gap-1">
              <span className="text-muted-foreground">Tên khách hàng:</span>
              <span>{error?.customerName}</span>
            </div>

            <div className="w-full flex flex-wrap items-center gap-1">
              <span className="text-muted-foreground">Nhóm Zalo:</span>
              <span>{error?.zaloGroup}</span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <div className="w-full flex flex-wrap items-center gap-1">
              <span className="text-muted-foreground">
                Thời gian hoạt động:
              </span>
              <span>{error?.duration}</span>
            </div>

            <div className="w-full flex flex-wrap items-center gap-1">
              <span className="text-muted-foreground">Ngày tạo:</span>
              <span>{error?.startTime}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-2">
        <Separator className="mt-4" />
      </div>

      <div className="flex flex-col gap-4 items-center px-2 py-4">
        <div className="w-full max-w-[808px] flex flex-col gap-4">
          <div className="flex flex-col gap-2 flex-1">
            <span className="font-medium">Loại lỗi:</span>
            <span className="bg-[#0000000D] px-3 py-4 rounded-md border">
              {error?.nearestError}
            </span>
          </div>

          <div className="flex flex-col gap-2 flex-1">
            <span className="font-medium">Trạng thái khết nối Zalo:</span>
            <span className="bg-[#0000000D] px-3 py-4 rounded-md border flex items-center gap-2">
              {getZaloBadgeIcon(error?.zaloStatusCode || "")}
              {error?.zaloConnectionStatus}
            </span>
          </div>

          <div className="flex flex-col gap-2 flex-1">
            <span>Hình ảnh được chụp tự động bởi Agent:</span>
            <Image src={ErrImg} alt="Error Capture" className="w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
