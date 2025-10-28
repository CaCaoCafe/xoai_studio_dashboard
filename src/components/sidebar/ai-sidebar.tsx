"use client";

import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarRight,
  useSidebar,
} from "../ui/sidebar";
import AiAssistant from "../legal-docs/ai-assistant";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { SendHorizonal } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
} from "../ui/input-group";
import TextareaAutosize from "react-textarea-autosize";
import { useCallback, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-message";
import AIAvatar from "../ai-avatart";
import { cn } from "@/lib/utils";

// Max message length constant
const MAX_MESSAGE_LENGTH = 1500;

export function AISidebar({
  ...props
}: React.ComponentProps<typeof SidebarRight>) {
  const { rightState } = useSidebar();
  // Form & validation schema
  const schema = z.object({
    message: z
      .string()
      .trim()
      // .min(1, { message: "Vui lòng nhập nội dung" })
      .max(MAX_MESSAGE_LENGTH, {
        message: `Tối đa ${MAX_MESSAGE_LENGTH} ký tự`,
      }),
  });
  type FormValues = z.infer<typeof schema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { message: "" },
  });
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [textareaRows, setTextareaRows] = useState(1);

  // Watch message
  const watchedMessage = form.watch("message");
  const trimmedMessage = watchedMessage?.trim() || "";

  const [sending, setSending] = useState(false);
  const [isWaitingResponse, setIsWaitingResponse] = useState(false);

  const userSendMessage = useCallback(
    async (values: FormValues) => {
      if (sending) return;
      const content = values.message.trim();
      if (!content) return;
      setSending(true);
      // Clear input
      const originalMessage = values.message; // restore if error
      form.setValue("message", "", {
        shouldValidate: false,
        shouldDirty: false,
      });
      setTextareaRows(1); // Reset rows
      // Optimistic UI
      const tempId = `temp-${Date.now()}`;
      // const optimisticMessage = {
      //   id: tempId,
      //   so_tay_id: notebook.id,
      //   noi_dung: content,
      //   ai_gui: false,
      //   thoi_gian_tao: new Date().toISOString(),
      // };
      // mutateMessages(
      //   (prev) =>
      //     prev
      //       ? {
      //           ...prev,
      //           items: [...prev.items, optimisticMessage],
      //           size: prev.items.length + 1,
      //         }
      //       : prev,
      //   { revalidate: false }
      // );

      //wait for 1s then set isWaitingResponse to true
      setTimeout(() => {
        setIsWaitingResponse(true);
      }, 500);

      try {
        // const created = await createChatMessage({
        //   so_tay_id: notebook.id,
        //   ai_gui: false,
        //   noi_dung: content,
        // });
        // Replace temp message

        // await mutateMessages();
        form.reset();
      } catch (err: any) {
        // mutateMessages(
        //   (prev) =>
        //     prev
        //       ? { ...prev, items: prev.items.filter((m) => m.id !== tempId) }
        //       : prev,
        //   { revalidate: false }
        // );

        toast.error(
          getErrorMessage(err?.response?.data?.message) ||
            "Có lỗi xảy ra, vui lòng thử lại sau."
        );
        // Restore original message
        form.setValue("message", originalMessage, { shouldValidate: true });
      } finally {
        setSending(false);
        setIsWaitingResponse(false);
        // Focus lại vào textarea sau khi gửi xong
        setTimeout(() => {
          textareaRef.current?.focus();
        }, 0);
      }
    },
    [
      form,
      // mutateMessages,
      // notebook.id,
      sending,
    ]
  );

  const onSubmit = (values: FormValues) => {
    userSendMessage(values);
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      form.handleSubmit(onSubmit)();
    }
  };
  return (
    <SidebarRight
      collapsible="offcanvas"
      {...props}
      side="right"
      className="p-0 pr-4"
    >
      <SidebarHeader className="md:mt-2 p-0 bg-background border-b py-4 px-3 rounded-t-xl font-medium text-primary">
        Trợ lý ảo AI
      </SidebarHeader>

      <SidebarContent className="bg-background">
        <div
          className={cn(
            "flex flex-col flex-1 gap-2 items-center justify-center",
            rightState === "collapsed" && "hidden"
          )}
        >
          <AIAvatar />
          <span>Tôi giúp được gì cho bạn?</span>
        </div>
      </SidebarContent>

      <SidebarFooter className="bg-background px-4 pb-4">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="relative w-full"
          >
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="m-0">
                  <FormControl>
                    <InputGroup
                      className="border-[#0000003B]! min-h-[52px]"
                      onKeyDown={handleKeyDown}
                    >
                      <TextareaAutosize
                        // autoFocus
                        data-slot="input-group-control"
                        className="max-h-[150px] items-center dark:bg-input/30 flex field-sizing-content w-full resize-none rounded-md bg-transparent px-3 py-2 text-base transition-[color,box-shadow] outline-none"
                        placeholder="Đặt câu hỏi..."
                        disabled={sending}
                        onHeightChange={(height, { rowHeight }) => {
                          if (!field.value || field.value.trim() === "") {
                            setTextareaRows(1);
                          } else {
                            const rows = Math.round(height / rowHeight);
                            setTextareaRows(rows);
                          }
                        }}
                        {...field}
                        ref={(e) => {
                          field.ref(e);
                          textareaRef.current = e;
                        }}
                      />
                      <InputGroupAddon
                        align={textareaRows > 1 ? "block-end" : "inline-end"}
                        className="justify-end pr-3.5"
                      >
                        <InputGroupButton
                          variant="default"
                          size="icon-sm"
                          type="submit"
            
                          disabled={sending}
                        >
                          <SendHorizonal className="size-4!" />
                        </InputGroupButton>
                      </InputGroupAddon>
                    </InputGroup>
                  </FormControl>
                  <FormMessage className="absolute -bottom-6 left-2" />
                </FormItem>
              )}
            />
          </form>
        </Form>
      </SidebarFooter>
      {/* <div className="w-full h-full md:pb-2 md:pr-4">
        <AiAssistant className="max-w-xs h-full! bg-background" />
      </div> */}
    </SidebarRight>
  );
}
