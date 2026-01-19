"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { createFeedback } from "@/lib/data/feedback";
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
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "./ui/spinner";
import { Label } from "./ui/label";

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
              <Button variant="outline" disabled={isSubmitting} className="md:min-w-20">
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
