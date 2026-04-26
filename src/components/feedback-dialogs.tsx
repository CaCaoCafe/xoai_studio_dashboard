"use client";

import { useEffect, useRef, useState } from "react";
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

const isGatewayTimeoutLikeError = (error: any) => {
  const statusCode = error?.response?.status;
  const responseData = error?.response?.data;
  const responseText =
    typeof responseData === "string"
      ? responseData
      : JSON.stringify(responseData ?? "");
  const messageText = String(error?.message ?? "");

  if (statusCode === 502 || statusCode === 503 || statusCode === 504) {
    return true;
  }

  return /gateway\s*time-?out|upstream\s+timed\s+out|nginx/i.test(
    `${responseText} ${messageText}`,
  );
};

interface CreateFeedbackDialogProps {
  orderId: string;
  userMessageContent: string | null;
  trigger?: React.ReactNode;
  disabled?: boolean;
  onCreated?: () => void | Promise<void>;
  onSubmitStart?: () => void;
  onSubmitResult?: (success: boolean) => void;
}

export function CreateFeedbackDialog({
  orderId,
  userMessageContent,
  trigger,
  disabled = false,
  onCreated,
  onSubmitStart,
  onSubmitResult,
}: CreateFeedbackDialogProps) {
  //const { mutate } = useSWRConfig();
  const [open, setOpen] = useState(false);
  const autoCloseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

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
    onSubmitStart?.();

    if (autoCloseTimeoutRef.current) {
      clearTimeout(autoCloseTimeoutRef.current);
    }

    autoCloseTimeoutRef.current = setTimeout(() => {
      setOpen(false);
      autoCloseTimeoutRef.current = null;
    }, 5000);

    try {
      await createFeedback({
        order_id: orderId,
        comment: data.comment,
      });

      onSubmitResult?.(true);
      toast.success("Gửi góp ý thành công!");
      reset();

      if (onCreated) {
        Promise.resolve(onCreated()).catch(() => {
          // Do not block success UI flow if refresh callback fails
        });
      }
      //mutate((key) => Array.isArray(key) && key[0] === "order-feedbacks");
    } catch (error: any) {
      if (isGatewayTimeoutLikeError(error)) {
        onSubmitResult?.(true);
        toast.warning("Yêu cầu đang được xử lý, vui lòng đợi trong giây lát.");
        reset();
        return;
      }

      onSubmitResult?.(false);
      toast.error(
        getErrorMessage(
          error?.response?.data?.detail ||
            "Có lỗi xảy ra, vui lòng thử lại sau",
        ),
      );
    }
  };

  useEffect(() => {
    return () => {
      if (autoCloseTimeoutRef.current) {
        clearTimeout(autoCloseTimeoutRef.current);
      }
    };
  }, []);

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (disabled && isOpen) {
          return;
        }
        setOpen(isOpen);
        if (!isOpen) {
          if (autoCloseTimeoutRef.current) {
            clearTimeout(autoCloseTimeoutRef.current);
            autoCloseTimeoutRef.current = null;
          }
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
                placeholder={`VD góp ý sai tên: Dầu ăn phải là Dầu ăn Olita Tường An bịch 18kg
VD góp ý sai số lượng: Dầu ăn 5t, t phải là túi`
                }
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
              <Button variant="outline" className="md:min-w-20">
                Đóng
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

const PAGE_SIZE = 10;
const SKELETON_COUNT = 3;

function FeedbackSkeleton() {
  return (
    <>
      {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
        <div key={i} className="p-4 border rounded-lg space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-16 w-full" />
        </div>
      ))}
    </>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-8 text-muted-foreground">{message}</div>
  );
}

function FeedbackItem({ feedback }: { feedback: any }) {
  return (
    <div className="p-4 border rounded-lg space-y-2 bg-secondary">
      <p className="text-sm text-muted-foreground">
        {format(
          new TZDate(feedback.created_at + "Z", "Asia/Ho_Chi_Minh"),
          "HH:mm - dd/MM/yyyy",
        )}
      </p>
      <p className="whitespace-pre-wrap break-words text-balance">
        {feedback.comment}
      </p>
    </div>
  );
}

export function FeedbackList({ orderId, trigger }: FeedbackListProps) {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);

  const {
    data: feedbackData,
    error,
    isLoading,
  } = useSWR(
    open ? ["order-feedbacks", orderId, page, PAGE_SIZE] : null,
    ([, id, p, size]) => getFeedbacksByOrderId(id, p, size),
    {
      shouldRetryOnError: false,
      revalidateOnFocus: false,
    },
  );

  const totalPages = feedbackData
    ? Math.ceil(feedbackData.total / PAGE_SIZE)
    : 0;
  const hasMultiplePages = feedbackData && feedbackData.total > PAGE_SIZE;

  const renderContent = () => {
    if (isLoading) return <FeedbackSkeleton />;
    if (error)
      return <EmptyState message="Có lỗi xảy ra, vui lòng thử lại sau" />;
    if (!feedbackData?.items.length)
      return <EmptyState message="Chưa có góp ý nào" />;

    return feedbackData.items.map((feedback) => (
      <FeedbackItem key={feedback.id} feedback={feedback} />
    ));
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {trigger ?? <Button variant="outline">Danh sách góp ý</Button>}
      </PopoverTrigger>
      <PopoverContent className="w-[90vw] md:w-[600px] p-0 border" align="end">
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
            <div className="p-4 space-y-4">{renderContent()}</div>
          </div>

          {hasMultiplePages && (
            <div className="p-4 border-t flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                <ChevronLeftIcon />
                Trang trước
              </Button>
              <span className="text-sm text-muted-foreground">
                Trang {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= totalPages}
              >
                Trang sau
                <ChevronRightIcon />
              </Button>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
