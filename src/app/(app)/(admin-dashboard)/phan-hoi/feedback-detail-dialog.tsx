"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogClose,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { PhanHoiSoTay } from "@/lib/data/phan-hoi";
import { format } from "date-fns";

// Local type aligned with what FeedbackPage passes
export type FeedbackDetail = {
  id: string;
  createdAt: string; // ISO string
  content: string;
  user: { ten: string; co_quan?: string; chuc_vu?: string };
};

interface FeedbackDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  feedback: PhanHoiSoTay | undefined;
}

export default function FeedbackDetailDialog({
  open,
  onOpenChange,
  feedback,
}: FeedbackDetailDialogProps) {
  if (!feedback) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader className="hidden">
        <DialogTitle className="text-primary">Thông tin người dùng</DialogTitle>
        <DialogDescription className="hidden">
          Thông tin chi tiết của người dùng
        </DialogDescription>
      </DialogHeader>
      <DialogContent className="md:w-[900px] overflow-auto p-0 border-none [&>button:first-of-type]:text-white">
        <div className="relative h-20 w-full bg-[#993F24]" />
        <div className="-mt-16 flex flex-col items-center px-6 text-center">
          <Avatar className="h-16 w-16 ring-4 ring-background">
            <AvatarImage
              src="/images/user-account.svg"
              alt={feedback.nguoi_dung.ten || "User"}
            />
            <AvatarFallback className="text-base font-semibold">
              {feedback.nguoi_dung.ten}
            </AvatarFallback>
          </Avatar>
          <h2 className="mt-3 text-xl font-semibold">{feedback.nguoi_dung.ten || "—"}</h2>
          <p className="text-sm text-muted-foreground">{feedback.nguoi_dung.co_quan_id || ""}</p>
          <Separator className="mt-4" />

          <div className="grid grid-cols-1 w-full pb-4">
            <div className="flex justify-between w-full py-[20px]">
              <p className="font-medium text-muted-foreground">Chức vụ:</p>
              <p>{feedback.nguoi_dung.chuc_vu || "-"}</p>
            </div>
            <Separator />
            
            <div className="flex justify-between w-full py-[20px]">
              <p className="font-medium text-muted-foreground">Ngày tạo phản hồi:</p>
              <p>{feedback.thoi_gian_phan_hoi ? format(new Date(feedback.thoi_gian_phan_hoi), "dd/MM/yyyy") : "-"}</p>
            </div>
            <Separator />
            <div className="flex flex-col gap-4 w-full py-[20px] items-start">
              <p className="font-medium text-muted-foreground">Phản hồi:</p>
              <p className="text-sm text-left">{feedback.noi_dung || "-"}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
