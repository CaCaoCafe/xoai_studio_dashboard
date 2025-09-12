"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import ChatGuide from "./chat-guide";
import ChatInfo from "./chat-info";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BookmarkPlus, SendHorizonal } from "lucide-react";
import { ChatMessageList } from "@/components/ui/chat/chat-message-list";
import {
  ChatBubble,
  ChatBubbleAvatar,
  ChatBubbleMessage,
} from "@/components/ui/chat/chat-bubble";
import AddNote from "../notes-panel/add-note";

const chat_history = [
  {
    role: "user",
    content:
      "Tôi muốn tách thửa đất cho con nhưng không rõ điều kiện hiện nay như thế nào. Nhờ bạn tư vấn giúp?",
  },
  {
    role: "ai",
    content:
      "Để tách thửa đất, bạn cần đáp ứng một số điều kiện như: diện tích tối thiểu sau khi tách thửa, mục đích sử dụng đất phù hợp với quy hoạch, và có giấy chứng nhận quyền sử dụng đất. Bạn có biết thửa đất hiện tại nằm ở đâu không?",
  },
  {
    role: "user",
    content:
      "Tôi ở huyện Hóc Môn, TP.HCM. Đất đã có sổ đỏ, là đất ở nông thôn.",
  },
  {
    role: "ai",
    content:
      "Theo Quyết định 60/2017/QĐ-UBND của UBND TP.HCM, tại Hóc Môn, diện tích tối thiểu để tách thửa đối với đất ở nông thôn là 80m²/thửa và chiều rộng mặt tiền không dưới 5m. Bạn nên kiểm tra lại diện tích từng phần sau khi tách có đáp ứng quy định này không.",
  },
  {
    role: "user",
    content:
      "Tôi định chia thành 2 phần, mỗi phần 90m², mặt tiền 5m. Vậy có đủ điều kiện không?",
  },
  {
    role: "ai",
    content:
      "Vâng, nếu mỗi phần sau tách đều đạt từ 80m² trở lên và chiều rộng mặt tiền từ 5m thì bạn đã đáp ứng điều kiện về diện tích. Ngoài ra, cần đảm bảo đất không vướng quy hoạch hoặc tranh chấp, và có lối đi hợp pháp.",
  },
  {
    role: "user",
    content: "Tôi cần làm thủ tục ở đâu và gồm những giấy tờ gì?",
  },
  {
    role: "ai",
    content:
      "Bạn nộp hồ sơ tại Văn phòng Đăng ký đất đai hoặc UBND cấp huyện. Hồ sơ gồm: đơn đề nghị tách thửa, bản sao sổ đỏ, bản vẽ hiện trạng tách thửa, giấy tờ tùy thân của bạn. Sau đó, cơ quan chức năng sẽ kiểm tra, đo đạc và cấp sổ mới sau khi tách.",
  },
  {
    role: "user",
    content: "Cảm ơn bạn. Thời gian xử lý thường bao lâu?",
  },
  {
    role: "ai",
    content:
      "Thông thường khoảng 15–20 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ. Tuy nhiên, có thể lâu hơn nếu cần xác minh thực địa hoặc khu vực đang có thay đổi quy hoạch.",
  },
];

export default function ChatPanel() {
  return (
    <div className="w-full h-[calc(100vh-64px)] flex flex-col px-5">
      <ScrollArea className="flex-1 overflow-y-auto p-4">
        <div className="bg-white flex items-center justify-between sticky top-0 z-10 border-b pb-4 pt-2">
          <h1 className="text-[22px]">Sổ mới</h1>
          <ChatGuide />
        </div>
        <ChatInfo />
        {/* <p>Chat messages will be displayed here.</p> */}

        <ChatMessageList className="p-0!">
          {chat_history.map((message, index) => (
            <ChatBubble
              variant={message.role === "ai" ? "received" : "sent"}
              key={index}
            >
              {message.role === "ai" && <ChatBubbleAvatar fallback="AI" />}
              <ChatBubbleMessage
                variant={message.role === "ai" ? "received" : "sent"}
              >
                {message.content}
                <br/>
                {message.role === "ai" && (
                  <AddNote
                    className="w-fit mt-4"
                    icon={<BookmarkPlus className="size-4" />}
                    label="Tạo ghi chú"
                  />
                )}
              </ChatBubbleMessage>
            </ChatBubble>
          ))}
        </ChatMessageList>
      </ScrollArea>

      <div className="px-4 pb-4">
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
    </div>
  );
}
