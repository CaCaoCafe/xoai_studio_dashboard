"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { MoveLeft } from "lucide-react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
  FormLabel,
} from "@/components/ui/form";
import { useState } from "react";
import { createUser, TaoNguoiDungPayload } from "@/lib/data/nguoi-dung";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Eye, EyeOff } from "lucide-react";
import { getErrorMessage } from "@/lib/error-message";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useTacnhan } from "@/hooks/use-tacnhan";
import {
  Tags,
  TagsContent,
  TagsEmpty,
  TagsGroup,
  TagsInput,
  TagsItem,
  TagsList,
  TagsTrigger,
  TagsValue,
} from "@/components/kibo-ui/tags";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const CreateUserSchema = z.object({
  email: z.string().min(1, "Vui lòng nhập email").email("Email không hợp lệ"),
  password: z
    .string()
    .min(6, "Mật khẩu tối thiểu 6 ký tự")
    .refine((val) => !/\s/.test(val), {
      message: "Mật khẩu không được chứa khoảng trống",
    }),
  ten: z.string().min(1, "Vui lòng nhập tên").max(100, "Tên tối đa 100 ký tự"),
});

type FormValues = z.infer<typeof CreateUserSchema>;

export default function CreateUserPage() {
  const form = useForm<FormValues>({
    resolver: zodResolver(CreateUserSchema),
    defaultValues: {
      email: "",
      password: "",
      ten: "",
    },
  });

  const { tacnhans, isLoading: loadingTacnhan } = useTacnhan();
  const [selected, setSelected] = useState<string[]>([]);
  console.log("tacnhans", tacnhans);

  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSelect = (value: string) => {
    setSelected((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleRemove = (value: string) => {
    setSelected((prev) => prev.filter((item) => item !== value));
  };

  const onSubmit = async (values: FormValues) => {
    const payload: TaoNguoiDungPayload = {
      email: values.email,
      password: values.password,
      ten: values.ten,
      tac_nhan_ids: selected.length > 0 ? selected : undefined,
    };
    setSubmitting(true);
    try {
      const created = await createUser(payload);
      toast.success("Tạo người dùng thành công");

      form.reset();
      setSelected([]);
    } catch (e: any) {
      const message = getErrorMessage(
        e.response.data.detail || "Có lỗi xảy ra, vui lòng thử lại."
      );
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 bg-background rounded-t-xl">
      <SitebarHeader showTrigger={false}>
        <div className="grid grid-cols-1 gap-3 w-full">
          <div className="flex flex-col md:flex-row gap-1 w-full justify-between">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <Button variant="ghost" size="icon" asChild>
                <a href=".">
                  <MoveLeft className="size-5" />
                </a>
              </Button>
              <h1 className="text-xl font-medium line-clamp-1">
                Thêm người dùng mới
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button variant="outline" className="border-[#0000003B]" asChild>
                <a href=".">Hủy bỏ</a>
              </Button>
              <Button
                onClick={() => {
                  form.handleSubmit(onSubmit)();
                }}
                disabled={submitting}
              >
                {submitting && <Spinner />}
                {submitting ? "Đang tạo..." : "Tạo người dùng"}
              </Button>
            </div>
          </div>
        </div>
      </SitebarHeader>

      {/* form */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-3xl mx-auto">
          {/* <p className="mb-4 text-lg text-primary font-medium">
            Thông tin người dùng
          </p> */}
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="grid grid-cols-1 gap-6"
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Email"
                        className="md:h-12 border-[#0000003B]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormLabel>Mật khẩu</FormLabel>
                    <FormControl>
                      <InputGroup className="md:h-12 border-[#0000003B]">
                        <InputGroupInput
                          placeholder="Mật khẩu"
                          type={showPassword ? "text" : "password"}
                          {...field}
                        />
                        <InputGroupAddon align="inline-end">
                          <InputGroupButton
                            aria-label="toggle password"
                            title="Ẩn/Hiện mật khẩu"
                            size="icon-sm"
                            onClick={() => {
                              setShowPassword((prev) => !prev);
                            }}
                          >
                            {!showPassword ? (
                              <Eye className="size-5" />
                            ) : (
                              <EyeOff className="size-5" />
                            )}
                          </InputGroupButton>
                        </InputGroupAddon>
                      </InputGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="ten"
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormLabel>Tên</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Tên"
                        className="md:h-12 border-[#0000003B]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 gap-1">
                <Label>Tác nhân</Label>
                <Tags className="w-full" placeholder="Chọn tác nhân">
                  <TagsTrigger className="border-[#0000003B] min-h-10 md:min-h-12">
                    {selected.map((tag) => (
                      <TagsValue
                        key={tag}
                        onRemove={() => handleRemove(tag)}
                        variant="secondary"
                        className="bg-[#E0E0E0] dark:bg-secondary rounded"
                      >
                        {tacnhans.find((t) => t.id === tag)?.ten}
                      </TagsValue>
                    ))}
                  </TagsTrigger>
                  <TagsContent>
                    <TagsInput placeholder="Tìm kiếm tác nhân..." />
                    <TagsList>
                      <TagsEmpty children="Không tìm thấy tác nhân" />
                      <TagsGroup>
                        {tacnhans.map((tag) => (
                          <TagsItem
                            key={tag.id}
                            onSelect={handleSelect}
                            value={tag.id}
                            className="justify-start gap-2 [&_svg:not([class*='text-'])]:text-primary-foreground items-start"
                          >
                            <Checkbox checked={selected.includes(tag.id)} className="mt-0.5" />
                            <div className="flex flex-col gap-0.5">
                              <span className="font-medium">{tag.ten}</span>
                              <span className="text-sm text-muted-foreground">
                                {tag.mo_ta}
                              </span>
                            </div>
                          </TagsItem>
                        ))}
                      </TagsGroup>
                    </TagsList>
                  </TagsContent>
                </Tags>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
