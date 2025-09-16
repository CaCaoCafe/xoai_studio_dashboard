"use client";

import { Button } from "@/components/ui/button";
import { Download, Funnel, RefreshCcw, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { conversations } from "./conversations";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { ChatMessageList } from "@/components/ui/chat/chat-message-list";
import {
  ChatBubble,
  ChatBubbleAvatar,
  ChatBubbleMessage,
} from "@/components/ui/chat/chat-bubble";

const chat_history = [
  {
    role: "user",
    content:
      "Nghị định 45/2023/NĐ-CP quy định về cải cách thủ tục hành chính trong lĩnh vực đất đai, bao gồm các nội dung chính như sau: 1. Rút ngắn thời gian giải quyết thủ tục hành chính liên quan đến đất đai từ 30 ngày xuống còn 15 ngày. 2. Đơn giản hóa hồ sơ, giấy tờ cần thiết cho các thủ tục hành chính về đất đai. 3. Áp dụng công nghệ thông tin trong việc tiếp nhận và xử lý hồ sơ để nâng cao hiệu quả và minh bạch. 4. Tăng cường kiểm tra, giám sát việc thực hiện các thủ tục hành chính về đất đai tại các cơ quan chức năng. Nghị định này có hiệu lực từ ngày 01/08/2023 và áp dụng cho tất cả các tổ chức, cá nhân có liên quan đến lĩnh vực đất đai.",
  },
  {
    role: "ai",
    content:
      "Tên: Nghị định 45/2023/NĐ-CP Nội dung: Quy định về cải cách thủ tục hành chính trong lĩnh vực đất đai. Ngày ban hành: 12/06/2023",
  },
  {
    role: "user",
    content: "Thông tin chi tiết về Nghị định 45/2023/NĐ-CP",
  },
  {
    role: "ai",
    content:
      "Nghị định 45/2023/NĐ-CP quy định về cải cách thủ tục hành chính trong lĩnh vực đất đai, bao gồm các nội dung chính như sau: 1. Rút ngắn thời gian giải quyết thủ tục hành chính liên quan đến đất đai từ 30 ngày xuống còn 15 ngày. 2. Đơn giản hóa hồ sơ, giấy tờ cần thiết cho các thủ tục hành chính về đất đai. 3. Áp dụng công nghệ thông tin trong việc tiếp nhận và xử lý hồ sơ để nâng cao hiệu quả và minh bạch. 4. Tăng cường kiểm tra, giám sát việc thực hiện các thủ tục hành chính về đất đai tại các cơ quan chức năng. Nghị định này có hiệu lực từ ngày 01/08/2023 và áp dụng cho tất cả các tổ chức, cá nhân có liên quan đến lĩnh vực đất đai.",
  },
  {
    role: "user",
    content: "Danh sách các văn bản liên quan đến cải cách thủ tục hành chính?",
  },
  {
    role: "ai",
    content:
      "1. Nghị định 45/2023/NĐ-CP về cải cách thủ tục hành chính trong lĩnh vực đất đai. 2. Thông tư 12/2023/TT-BTNMT hướng dẫn thực hiện Nghị định 45/2023/NĐ-CP. 3. Quyết định 34/2023/QĐ-TTg về việc phê duyệt kế hoạch cải cách thủ tục hành chính giai đoạn 2023-2025. 4. Công văn 5678/BTP-QLTHA về việc triển khai các biện pháp cải cách thủ tục hành chính trong lĩnh vực tư pháp. 5. Thông tư 08/2023/TT-BNV về việc hướng dẫn thực hiện cải cách thủ tục hành chính tại các cơ quan nhà nước.",
  },
];

export default function ChatHistory() {
  const searchParams = useSearchParams();
  const conversationId = searchParams.get("id") || conversations[0].id;
  const router = useRouter();

  return (
    <section className="flex flex-row flex-1">
      <div className="w-1/3 flex flex-col">
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            <Select>
              <SelectTrigger className="grow rounded-full border-[#0000003B] font-medium">
                <div className="flex flex-row items-center gap-2">
                  <Funnel />
                  <SelectValue placeholder="Bộ lọc" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">Mới nhất</SelectItem>
                <SelectItem value="oldest">Cũ nhất</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-[#0000003B]"
            >
              <RefreshCcw />
            </Button>
            <Button
              variant="outline"
              className="rounded-full border-[#006FFF] text-[#006FFF]"
            >
              <Download />
              Xuất file
            </Button>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4" />
            <Input
              className="pl-10 h-10 border-[#0000003B] rounded-full"
              placeholder="Tìm kiếm theo tên, phòng ban..."
            />
          </div>
        </div>
        <Separator />
        <ScrollArea className="grid grid-cols-1 max-h-[calc(100vh-204px)]">
          {conversations.map((c) => (
            <div key={c.id}>
              <Card
                className={cn(
                  "py-4 px-6 border-none shadow-none rounded-none hover:bg-[#FBEDE7]",
                  c.id === conversationId && "bg-[#FBEDE7]"
                )}
                onClick={() => router.push(`/lich-su-hoi-thoai?id=${c.id}`)}
              >
                <div className="flex justify-between">
                  <div className="flex flex-col gap-2">
                    <span className="font-medium line-clamp-1">
                      {c.user.ten}
                    </span>
                    <span className="text-sm text-muted-foreground line-clamp-1">
                      {c.user.phong_ban}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground truncate">
                    {format(c.updatedAt, "HH:mm - dd/MM/yyyy")}
                  </span>
                </div>
              </Card>

              <Separator />
            </div>
          ))}
        </ScrollArea>
      </div>

      <Separator orientation="vertical" />

      <div className="flex-1 flex flex-col">
        <div className="py-3 px-4">
          <Button
            variant="ghost"
            className="text-lg font-medium p-0 hover:bg-transparent"
          >
            {conversations.find((c) => c.id === conversationId)?.user.ten}
          </Button>
        </div>
        <Separator />
        <ScrollArea className="h-[calc(100vh-124px)] p-4">
          <ChatMessageList className="p-0!">
            {chat_history.map((message, index) => (
              <ChatBubble
                variant={message.role === "user" ? "received" : "sent"}
                key={index}
              >
                {message.role === "user" && (
                  <ChatBubbleAvatar
                    fallback="U"
                    src="/images/user-account.svg"
                    size={10}
                  />
                )}
                <ChatBubbleMessage
                  variant={message.role === "user" ? "received" : "sent"}
                  className={cn(
                    "rounded-[16px]",
                    message.role === "user" && "bg-secondary !p-4"
                  )}
                >
                  {message.content}
                </ChatBubbleMessage>
              </ChatBubble>
            ))}
          </ChatMessageList>
        </ScrollArea>
      </div>
    </section>
  );
}
