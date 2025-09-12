"use client";

import { FileSearch, FileText, Paperclip, Plus } from "lucide-react";
import { Button } from "../ui/button";
import { ScrollArea } from "../ui/scroll-area";

interface DocsPanelProps {
  docs: {
    title: string;
    url: string;
  }[];
}

export function DocsPanel({ docs }: DocsPanelProps) {
  return (
    <ScrollArea className="bg-[#F9F5F4] h-[calc(100vh-64px)]">
      <div className="flex flex-col gap-4 sticky top-0 z-10 bg-[#F9F5F4] p-6">
        <h1 className="text-[22px]">Dữ liệu</h1>
        <Button className="w-full rounded-full bg-[#CC5F33] hover:bg-[#CC5F33]/90 px-6 py-2.5 min-h-10 cursor-pointer text-white font-medium text-sm">
          <Plus />
          Thêm dữ liệu
        </Button>
      </div>

      <div className="pb-6 px-2">
        {docs.length > 0 ? (
          docs.map((doc, index) => (
            <div
              key={index}
              className="rounded-full hover:bg-[#FF33331A] w-full py-4 px-3 flex items-center justify-between gap-2 cursor-pointer transition-colors duration-200"
            >
              <Paperclip className="shrink-0 size-5" />
              <p className="line-clamp-1 select-none flex-1">{doc.title}</p>
              <FileSearch className="shrink-0 size-5 text-[#CC5F33]" />{" "}
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center text-center px-2 h-[calc(100vh-290px)]">
            <div className="flex flex-col gap-4 items-center justify-center">
              <FileText className="size-16 text-[#0000004D]" />
              <p className="text-gray-500 font-medium">
                Các nguồn đã lưu sẽ xuất hiện ở đây
              </p>
              <p className="text-gray-400 text-sm -mt-3">
                Nhấp vào Thêm dữ liệu ở trên để thêm tệp PDF, trang web, văn
                bản, video hoặc âm thanh. Hoặc nhập tệp trực tiếp từ Google
                Drive.
              </p>
            </div>
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
