"use client";

import { RichTextEditor } from "@/components/tiptap/rich-text-editor";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { SquareKanban } from "lucide-react";

interface ViewNoteProps {
  note: {
    title: string;
    content: string;
  };
}

export default function ViewNote({ note }: ViewNoteProps) {
  return (
    <Dialog>
      <DialogTrigger
        className={cn(
          "w-full h-auto bg-transparent hover:bg-[#FF33331A] shadow-none rounded-4xl",
          "text-black flex gap-2 justify-start items-start p-4 cursor-pointer transition-colors duration-200"
        )}
      >
        <SquareKanban className="shrink-0 size-5 text-[#FDAD00] -rotate-90 mt-1" />
        <span className="text-base font-normal line-clamp-2 whitespace-normal text-start">
          {note.content}
        </span>
      </DialogTrigger>
      <DialogContent
        className="p-0 lg:min-w-[884px]!"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <DialogHeader className="py-4 px-4 border-b border-[#E4E4E7]">
          <DialogTitle className="text-[22px]">{note.title}</DialogTitle>
          <DialogDescription className="hidden">Xem ghi chú</DialogDescription>
        </DialogHeader>

        <div className="-mt-1">
          <RichTextEditor placeholder="Viết ghi chú..." value={note.content} />
        </div>

        <DialogFooter className="pb-4 px-4">
          <DialogClose asChild>
            <Button
              variant="outline"
              className="border-[#B3261E] rounded-full text-[#B3261E] hover:text-[#B3261E] h-10 w-[146px]"
            >
              Xóa ghi chú
            </Button>
          </DialogClose>
          <Button className="bg-[#CC5F33] hover:bg-[#CC5F33]/90 rounded-full h-10 w-[146px]">
            Lưu ghi chú
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
