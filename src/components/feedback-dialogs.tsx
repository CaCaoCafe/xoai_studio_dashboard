"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import useSWR from "swr";
import { createFeedback, getFeedbacksByOrderId } from "@/lib/data/feedback";
import { getErrorMessage } from "@/lib/error-message";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "./ui/spinner";
import { Label } from "./ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { TZDate } from "@date-fns/tz";
import { format } from "date-fns";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

const createFeedbackSchema = z.object({
  comment: z
    .string()
    .min(1, "Vui lòng nhập nội dung góp ý")
    .max(2000, "Nội dung góp ý tối đa 2000 ký tự"),
});

type CreateFeedbackFormData = z.infer<typeof createFeedbackSchema>;

interface CreateFeedbackDialogProps {
  orderId: string;
  userMessageContent: string | null;
  trigger?: React.ReactNode;
}

export function CreateFeedbackDialog({
  orderId,
  userMessageContent,
  trigger,
}: CreateFeedbackDialogProps) {
  //const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateFeedbackFormData>({
    resolver: zodResolver(createFeedbackSchema),
    defaultValues: {
      comment: "",
    },
  });

  const onSubmit = async (data: CreateFeedbackFormData) => {
    try {
      await createFeedback({
        order_id: orderId,
        comment: data.comment,
      });
      toast.success("Gửi góp ý thành công!");
      setOpen(false);
      reset();
      //mutate((key) => Array.isArray(key) && key[0] === "order-feedbacks");
    } catch (error: any) {
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail ||
            "Có lỗi xảy ra, vui lòng thử lại sau",
        ),
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) {
          reset();
        }
      }}
    >
      <DialogTrigger asChild>{trigger ?? <Button>Góp ý</Button>}</DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">Góp ý</DialogTitle>
          <DialogDescription className="hidden">
            Vui lòng nhập nội dung góp ý của bạn bên dưới.
          </DialogDescription>
        </DialogHeader>

        {userMessageContent && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="user_message_content">
              Tin nhắn của khách hàng
            </Label>
            <Textarea
              id="user_message_content"
              className="min-h-10 max-h-32 resize-none bg-[#0000000D] border-[#0000001A]"
              value={userMessageContent}
              autoFocus={false}
              readOnly
            />
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4">
            <Field data-invalid={!!errors.comment} className="gap-2">
              <Label htmlFor="comment">Nội dung góp ý</Label>
              <Textarea
                autoFocus
                id="comment"
                placeholder="Nhập nội dung góp ý"
                className="min-h-32 max-h-[45vh] resize-none"
                disabled={isSubmitting}
                aria-invalid={!!errors.comment}
                {...register("comment")}
              />
              <FieldError errors={[errors.comment]} />
            </Field>
          </div>

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button
                variant="outline"
                disabled={isSubmitting}
                className="md:min-w-20"
              >
                Hủy
              </Button>
            </DialogClose>
            <Button
              type="submit"
              className="bg-[#B54F2C] md:min-w-20"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Spinner />
                  Đang xử lý...
                </>
              ) : (
                "Gửi"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface FeedbackListProps {
  orderId: string;
  trigger?: React.ReactNode;
}

export function FeedbackList({ orderId, trigger }: FeedbackListProps) {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const {
    data: feedbackData,
    error,
    isLoading,
  } = useSWR(
    open ? ["order-feedbacks", orderId, page, pageSize] : null,
    ([, id, p, size]) => getFeedbacksByOrderId(id, p, size),
    {
      shouldRetryOnError: false,
      revalidateOnFocus: false,
    },
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {trigger ?? <Button variant="outline">Danh sách góp ý</Button>}
      </PopoverTrigger>
      <PopoverContent className="w-[90vw] md:w-[600px] p-0" align="end">
        <div className="flex flex-col max-h-[70vh] md:max-h-[500px]">
          <div className="p-4 border-b sticky top-0 bg-background z-10">
            <h3 className="font-semibold text-lg">Danh sách góp ý</h3>
            {feedbackData && (
              <p className="text-sm text-muted-foreground mt-1">
                Tổng số: {feedbackData.total} góp ý
              </p>
            )}
          </div>

          <div className="flex-1 overflow-auto">
            <div className="p-4 space-y-4">
              {isLoading && (
                <>
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="p-4 border rounded-lg space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-16 w-full" />
                    </div>
                  ))}
                </>
              )}

              {error && (
                <div className="text-center py-8 text-destructive">
                  Có lỗi xảy ra khi tải danh sách góp ý
                </div>
              )}

              {!isLoading && !error && feedbackData?.items.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  Chưa có góp ý nào
                </div>
              )}

              {!isLoading &&
                !error &&
                feedbackData?.items.map((feedback) => (
                  <div
                    key={feedback.id}
                    className="p-4 border rounded-lg space-y-2 bg-secondary"
                  >
                    <div className="flex items-start justify-between">
                      <p className="text-sm text-muted-foreground">
                        {format(
                          new TZDate(
                            feedback.created_at + "Z",
                            "Asia/Ho_Chi_Minh",
                          ),
                          "HH:mm - dd/MM/yyyy",
                        )}
                      </p>
                    </div>
                    <p className="whitespace-pre-wrap break-words text-balance">
                      {feedback.comment}
                    </p>
                  </div>
                ))}
            </div>
          </div>

          {feedbackData && feedbackData.total > pageSize && (
            <div className="p-4 border-t flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                <ChevronLeftIcon/>
                Trang trước
              </Button>
              <span className="text-sm text-muted-foreground">
                Trang {page} / {Math.ceil(feedbackData.total / pageSize)}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= Math.ceil(feedbackData.total / pageSize)}
              >
                Trang sau
                <ChevronRightIcon/>
              </Button>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
