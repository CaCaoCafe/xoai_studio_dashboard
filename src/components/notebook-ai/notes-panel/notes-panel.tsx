"use client";

import { FileText, MessageCircleQuestion } from "lucide-react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Separator } from "../../ui/separator";
import AddNote from "./add-note";
import ViewNote from "./view-note";

interface NotesPanelProps {
  notes: {
    title: string;
    content: string;
  }[];
}

export function NotesPanel({ notes }: NotesPanelProps) {
  console.log(notes);
  return (
    <ScrollArea className="pt-6 pr-5 h-[calc(100vh-64px)] rounded-t-3xl">
      {/* <h1 className="text-[22px]">Dữ liệu</h1> */}
      <div className="px-4 py-6 sticky top-0 z-10 bg-[#F9F5F4] rounded-t-2xl">
        {/* <Button className="w-full rounded-full bg-transparent hover:bg-secondary px-6 py-2.5 min-h-10 cursor-pointer text-[#CC5F33] font-medium text-sm border border-[#CC5F33]">
          <Plus />
          Thêm ghi chú
        </Button> */}

        <AddNote />
      </div>

      <div className="px-3 bg-[#F9F5F4] pb-4">
        {notes.length > 0 ? (
          notes.map((note, index) => (
            <ViewNote
              key={index}
              note={note}
            />
            // <Button
            //   key={index}
              // className={cn(
              //   "w-full h-auto bg-transparent hover:bg-[#FF33331A] shadow-none rounded-4xl",
              //   "text-black justify-start items-start p-4 cursor-pointer transition-colors duration-200"
              // )}
            // >
            //   <SquareKanban className="shrink-0 size-5 text-[#FDAD00] -rotate-90" />
            //   <span className="text-base font-normal line-clamp-2 whitespace-normal text-start">
            //     {note.content}
            //   </span>
            // </Button>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center text-center px-2 h-[calc(100vh-350px)]">
            <div className="flex flex-col gap-4 items-center justify-center">
              <FileText className="size-16 text-[#0000004D]" />
              <p className="text-base font-medium text-[#00000099]">
                Các ghi chú sẽ xuất hiện ở đây
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="sticky bottom-0 z-10 bg-white pt-2 px-1 flex flex-col items-center justify-center gap-2">
        <Button className="w-full " variant="ghost">
          <MessageCircleQuestion className="size-5!"/>
          Hỗ trợ và góp ý
        </Button>

        <Separator className="w-full" />

        <div className="text-center text-sm pb-4 pt-2 flex flex-col items-center gap-0.5">
          <p className="text-[#1D1B2099]">Phát triển và vận hành bởi</p>
          <p className="font-medium">AI Luật - Trợ lý AI LuatVietnam.vn</p>
          <p className="text-[#1D1B2099] mt-0.5">
            Tổng đài hỗ trợ:{" "}
            <strong className="text-black">0938 36 1919</strong>
          </p>
        </div>
      </div>
    </ScrollArea>
  );
}
