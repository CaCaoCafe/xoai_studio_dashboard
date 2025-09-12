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
import { Plus } from "lucide-react";

interface AddNoteProps {
  className?: string;
  label?: string;
  icon?: React.ReactNode;
}

export default function AddNote({
  className,
  label = "Thêm ghi chú",
  icon = <Plus className="w-4 h-4" />,
}: AddNoteProps) {
  return (
    <Dialog>
      <DialogTrigger
        className={cn(
          "inline-flex gap-2 items-center justify-center w-full h-10 rounded-full bg-transparent hover:bg-secondary px-6 py-2.5 cursor-pointer text-[#CC5F33] font-medium text-sm border border-[#CC5F33]",
          className
        )}
      >
        {icon}
        {label}
      </DialogTrigger>
      <DialogContent
        className="p-0 lg:min-w-[884px]!"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <DialogHeader className="py-4 px-4 border-b border-[#E4E4E7]">
          <DialogTitle className="text-[22px]">Ghi chú mới</DialogTitle>
          <DialogDescription className="hidden">
            Tạo ghi chú mới
          </DialogDescription>
        </DialogHeader>

        <div className="-mt-1">
          <RichTextEditor placeholder="Viết ghi chú..." />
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
            Tạo ghi chú
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
