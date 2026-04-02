"use client";

import useSWR from "swr";
import Link from "next/link";
import { MoveLeft } from "lucide-react";
import { format } from "date-fns";
import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  getChatHistoryById,
  getChatInterestStatusBadgeClass,
  getChatInterestStatusLabel,
} from "@/lib/data/lich-su-chat";
import { getErrorMessage } from "@/lib/error-message";

interface HistoryDetailProps {
  id: string;
}

export default function HistoryDetail({ id }: HistoryDetailProps) {
  const { data, error, isLoading } = useSWR(
    ["chat-history-detail", id],
    ([, conversationId]) => getChatHistoryById(conversationId),
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center gap-2 rounded-t-xl bg-background">
        <Spinner />
        <span>Đang tải dữ liệu...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full items-center justify-center rounded-t-xl bg-background px-6 text-center text-red-500">
        {getErrorMessage(
          (error as any)?.response?.data?.detail ||
            "Không thể tải chi tiết cuộc hội thoại."
        )}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 rounded-t-xl bg-background px-6 text-center">
        <p>Không tìm thấy cuộc hội thoại.</p>
        <Button asChild variant="outline">
          <Link href="/quan-ly-lich-su">Quay về danh sách</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col rounded-t-xl bg-background">
      <SitebarHeader showTrigger={false}>
        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/quan-ly-lich-su">
                <MoveLeft className="size-5" />
              </Link>
            </Button>
            <h1 className="line-clamp-1 text-xl font-medium">Chi tiết lịch sử chat</h1>
          </div>
          <Badge
            className={cn(
              "font-medium",
              getChatInterestStatusBadgeClass(data.trang_thai_quan_tam)
            )}
          >
            {getChatInterestStatusLabel(data.trang_thai_quan_tam)}
          </Badge>
        </div>
      </SitebarHeader>

      <div className="grid grid-cols-1 gap-4 border-b p-4 md:grid-cols-3">
        <div className="rounded-lg border bg-card p-3">
          <p className="text-sm text-muted-foreground">Khách hàng</p>
          <p className="text-base font-medium">{data.ten_khach_hang}</p>
          <p className="text-sm text-muted-foreground">{data.so_dien_thoai || "-"}</p>
        </div>
        <div className="rounded-lg border bg-card p-3">
          <p className="text-sm text-muted-foreground">Bắt đầu hội thoại</p>
          <p className="text-base font-medium">
            {format(new Date(data.conversation_started_at), "dd/MM/yyyy HH:mm")}
          </p>
          <p className="text-sm text-muted-foreground">
            Cập nhật: {format(new Date(data.updated_at), "dd/MM/yyyy HH:mm")}
          </p>
        </div>
        <div className="rounded-lg border bg-card p-3">
          <p className="text-sm text-muted-foreground">Tóm tắt</p>
          <p className="text-base font-medium">{data.tom_tat_hoi_thoai}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-auto p-4">
        {data.messages.map((message) => {
          const isUser = message.sender_type === "user";
          const isSystem = message.sender_type === "system";
          return (
            <div
              key={message.id}
              className={cn("flex", isUser ? "justify-end" : "justify-start")}
            >
              <div
                className={cn(
                  "max-w-[85%] rounded-xl px-4 py-3 shadow-sm md:max-w-[70%]",
                  isUser
                    ? "bg-primary text-primary-foreground"
                    : isSystem
                      ? "bg-muted text-foreground"
                      : "border bg-card text-foreground"
                )}
              >
                <div className="mb-1 flex items-center justify-between gap-4 text-xs opacity-80">
                  <span className="font-medium">{message.sender_name}</span>
                  <span>{format(new Date(message.created_at), "HH:mm dd/MM/yyyy")}</span>
                </div>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
