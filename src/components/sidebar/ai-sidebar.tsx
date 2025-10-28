"use client";

import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRight,
  useSidebar,
} from "../ui/sidebar";
import AiAssistant from "../legal-docs/ai-assistant";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
  FolderInput,
  PencilIcon,
  Plus,
  SendHorizonal,
  Trash2,
} from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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
      <Tabs
        defaultValue="assistant"
        className="flex flex-col flex-1 gap-0 h-full"
      >
        <SidebarHeader className="md:mt-2 p-0 bg-background pt-2 px-3 rounded-t-xl font-medium text-primary flex-shrink-0">
          <TabsList className="w-full bg-transparent p-0 gap-2 rounded-none">
            <TabsTrigger
              value="assistant"
              className={cn(
                "shadow-none! rounded-none font-semibold",
                "data-[state=active]:text-primary",
                "data-[state=active]:border-b-primary data-[state=active]:border-b-2"
              )}
            >
              Trợ lý ảo AI
            </TabsTrigger>
            <TabsTrigger
              value="activities"
              className={cn(
                "shadow-none! rounded-none font-semibold",
                "data-[state=active]:text-primary",
                "data-[state=active]:border-b-primary data-[state=active]:border-b-2"
              )}
            >
              Hoạt động
            </TabsTrigger>
          </TabsList>
        </SidebarHeader>
        <TabsContent value="assistant" className="flex flex-col flex-1">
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

          <SidebarFooter className="bg-background px-3 pb-3 flex-shrink-0">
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
                            align={
                              textareaRows > 1 ? "block-end" : "inline-end"
                            }
                            className={cn(
                              "justify-end",
                              textareaRows == 1 && "pr-4"
                            )}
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
        </TabsContent>

        <TabsContent
          value="activities"
          className="flex flex-col flex-1 min-h-0"
        >
          <SidebarContent className="bg-background gap-0">
            <SidebarGroup>
              <SidebarGroupLabel className="text-base font-bold">
                Tuần này
              </SidebarGroupLabel>
              <SidebarGroupContent className="flex flex-col">
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton className="h-auto items-start">
                      <PencilIcon className="text-primary size-5 mt-1" />
                      <div className="grid grid-cols-1 gap-0.5">
                        <span>Bạn vừa chỉnh sửa HĐ MAU trong Thư mục B</span>
                        <span className="text-xs text-muted-foreground">
                          14:30 24/10/2025
                        </span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="text-base font-bold">
                Tháng này
              </SidebarGroupLabel>
              <SidebarGroupContent className="flex flex-col">
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton className="h-auto items-start">
                      <PencilIcon className="text-primary size-5 mt-1" />
                      <div className="grid grid-cols-1 gap-0.5">
                        <span>
                          nguyenvanan@gmail.com vừa chỉnh sửa HĐ MAU trong Thư
                          mục B
                        </span>
                        <span className="text-xs text-muted-foreground">
                          14:30 17/10/2025
                        </span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton className="h-auto items-start">
                      <FolderInput className="text-primary size-5 mt-1" />
                      <div className="grid grid-cols-1 gap-0.5">
                        <span>
                          Bạn vừa di chuyển HĐ MAU từ Phap Ly Du An sang Thư mục
                          B
                        </span>
                        <span className="text-xs text-muted-foreground">
                          14:30 17/10/2025
                        </span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton className="h-auto items-start">
                      <Plus className="text-primary size-5 mt-1" />
                      <div className="grid grid-cols-1 gap-0.5">
                        <span>Bạn vừa tạo HĐ MAU trong Phap Ly Du An</span>
                        <span className="text-xs text-muted-foreground">
                          14:30 17/10/2025
                        </span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton className="h-auto items-start">
                      <Trash2 className="text-primary size-5 mt-1" />
                      <div className="grid grid-cols-1 gap-0.5">
                        <span>
                          nguyenvanan@gmail.com vừa xóa HĐ MAU trong Phap Ly Du
                          An
                        </span>
                        <span className="text-xs text-muted-foreground">
                          14:30 17/10/2025
                        </span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="text-base font-bold">
                Tháng trước
              </SidebarGroupLabel>
              <SidebarGroupContent className="flex flex-col">
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton className="h-auto items-start">
                      <PencilIcon className="text-primary size-5 mt-1" />
                      <div className="grid grid-cols-1 gap-0.5">
                        <span>
                          nguyenvanan@gmail.com vừa chỉnh sửa HĐ MAU trong Thư
                          mục B
                        </span>
                        <span className="text-xs text-muted-foreground">
                          14:30 17/10/2025
                        </span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton className="h-auto items-start">
                      <FolderInput className="text-primary size-5 mt-1" />
                      <div className="grid grid-cols-1 gap-0.5">
                        <span>
                          Bạn vừa di chuyển HĐ MAU từ Phap Ly Du An sang Thư mục
                          B
                        </span>
                        <span className="text-xs text-muted-foreground">
                          14:30 17/10/2025
                        </span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton className="h-auto items-start">
                      <Plus className="text-primary size-5 mt-1" />
                      <div className="grid grid-cols-1 gap-0.5">
                        <span>Bạn vừa tạo HĐ MAU trong Phap Ly Du An</span>
                        <span className="text-xs text-muted-foreground">
                          14:30 17/10/2025
                        </span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton className="h-auto items-start">
                      <Trash2 className="text-primary size-5 mt-1" />
                      <div className="grid grid-cols-1 gap-0.5">
                        <span>
                          nguyenvanan@gmail.com vừa xóa HĐ MAU trong Phap Ly Du
                          An
                        </span>
                        <span className="text-xs text-muted-foreground">
                          14:30 17/10/2025
                        </span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </TabsContent>
      </Tabs>
    </SidebarRight>
  );
}
