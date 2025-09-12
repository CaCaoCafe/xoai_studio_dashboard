"use client";

import { MessageSquareText, Upload, Users } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "../ui/separator";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

const items = [
  {
    title: "Một chatbot dựa trên các nguồn của bạn",
    description:
      "Tải tài liệu lên và Open Notebook sẽ trả lời các câu hỏi chi tiết hoặc hiển thị những thông tin quan trọng.",
    icon: <Upload />,
  },
  {
    title: "Nhanh chóng nắm được nội dung của tài liệu bất kỳ",
    description:
      "Biến các tài liệu chuyên môn thành định dạng dễ hiểu hơn như câu hỏi thường gặp hoặc tóm tắt thông tin.",
    icon: <MessageSquareText />,
  },
  {
    title: "Chia sẻ thông tin của bạn với mọi người",
    description:
      "Thêm tài liệu quan trọng vào sổ tay và chia sẽ với tổ chức để xây dựng cơ sở tri thức chung.",
    icon: <Users />,
  },
];

export function SmartNotebookTab() {
  return (
    <div className="pt-10 w-full max-w-4xl 2xl:max-w-[1220px] flex flex-col items-center justify-center space-y-6">
      <h1 className="text-[32px] leading-10 text-center text-[#CC5F33] font-medium">
        Tạo sổ tay đầu tiên của bạn
      </h1>
      <p className="-mt-4 text-base">
        Trợ lý A.I hỗ trợ viết và nghiên cứu, phát huy tối đa hiệu quả khi có
        các tài liệu do bạn cung cấp
      </p>

      <Dialog>
        <DialogTrigger className="rounded-full bg-[#CC5F33] hover:bg-[#CC5F33]/90 px-6 py-2.5 min-h-10 min-w-[158px] cursor-pointer text-white font-medium text-sm">
          Tạo sổ mới
        </DialogTrigger>
        <DialogContent
          showCloseButton={false}
          className="rounded-3xl lg:min-w-[846px]"
        >
          <DialogHeader>
            <DialogTitle className="text-[#CC5F33] text-2xl">
              Sổ tay của tôi
            </DialogTitle>
            <DialogDescription className="text-base text-black">
              Sổ tay là một cách tuyệt với để sắp xếp suy nghĩ, ý tưởng và tài
              liệu của bạn. Bạn có thể tạo sổ tay cho các chủ đề và dự án nghiên
              cứu khác nhau v.v...
            </DialogDescription>
          </DialogHeader>
          <Separator />

          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name">Tên sổ</Label>
              <Input
                id="name"
                name="name"
                className="border-[#0000001F] rounded-[8px] h-12 text-base!"
                placeholder="Tên sổ mới"
                autoComplete="off"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="description">Mô tả</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Mô tả sổ"
                className="resize-none h-32 border-[#0000001F] rounded-[8px] text-base!"
              />
            </div>
          </div>

          <DialogFooter>
            {/* <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose> */}
            <Button
              type="submit"
              className="rounded-full bg-[#CC5F33] hover:bg-[#CC5F33]/90 px-6 py-2.5 min-h-10 min-w-[158px] cursor-pointer text-white text-sm"
            >
              Tạo sổ mới
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {items.map((item) => (
          <div
            key={item.title}
            className={cn(
              "flex flex-col gap-4 items-center bg-[#FBF4F2] rounded-2xl p-6",
              "[&_svg]:shrink-0 [&_svg]:size-10 [&_svg]:text-[#CC5F33]"
            )}
          >
            {item.icon}
            <div className="flex-1 text-center text-sm">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
