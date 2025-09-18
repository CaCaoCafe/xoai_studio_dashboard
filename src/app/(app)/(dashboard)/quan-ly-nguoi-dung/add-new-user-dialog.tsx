"use client";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { useEffect, useState } from "react";
import { createUser, TaoNguoiDungPayload } from "@/lib/data/nguoi-dung";
import { getAllAgencies, CoQuan } from "@/lib/data/co-quan";
import { toast } from "sonner";

type FormValues = {
  email: string;
  password: string;
  ten: string;
  gioi_tinh?: string;
  co_quan_id?: string; // agency selection
  chuc_vu?: string; // optional
  // Other visible fields that are NOT sent can still be stored locally if needed
};

export default function AddNewUserDialog() {
  const form = useForm<FormValues>({
    defaultValues: {
      email: "",
      password: "",
      ten: "",
      gioi_tinh: undefined,
      co_quan_id: undefined,
      chuc_vu: "",
    },
  });

  const [agencies, setAgencies] = useState<CoQuan[]>([]);
  const [loadingAgencies, setLoadingAgencies] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    setLoadingAgencies(true);
    getAllAgencies()
      .then((res) => {
        if (active) setAgencies(res.items);
      })
      .catch(() => {
        // toast.error("Không tải được danh sách cơ quan");
      })
      .finally(() => {
        if (active) setLoadingAgencies(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const onSubmit = async (values: FormValues) => {
    const payload: TaoNguoiDungPayload = {
      email: values.email,
      password: values.password,
      ten: values.ten,
      // optional only if user selected
      ...(values.gioi_tinh ? { gioi_tinh: values.gioi_tinh } : {}),
      ...(values.co_quan_id ? { co_quan_id: values.co_quan_id } : {}),
      ...(values.chuc_vu ? { chuc_vu: values.chuc_vu } : {}),
    };
    setSubmitting(true);
    try {
      await createUser(payload);
      toast.success("Tạo người dùng thành công");
      form.reset();
    } catch (e: any) {
      toast.error(
        e?.response?.data?.message ||
          "Tạo người dùng thất bại, vui lòng thử lại"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="rounded-full">Thêm người dùng</Button>
      </DialogTrigger>
      <DialogContent className="md:min-w-[70%]">
        <DialogHeader>
          <DialogTitle className="text-primary">Thêm người dùng</DialogTitle>
          <DialogDescription className="hidden">
            Thêm người dùng mới vào hệ thống
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6"
          >
            {/* Column 1 */}
            <div className="grid grid-cols-1 gap-3 md:gap-6">
              <FormField
                control={form.control}
                name="email"
                rules={{ required: "Email là bắt buộc" }}
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="Email"
                        className="rounded md:h-14 border-[#0000003B]"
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
                rules={{ required: "Mật khẩu là bắt buộc" }}
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="Mật khẩu"
                        className="rounded md:h-14 border-[#0000003B]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="ten"
                rules={{ required: "Họ và tên là bắt buộc" }}
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="Họ và tên"
                        className="rounded md:h-14 border-[#0000003B]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gioi_tinh"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <SelectTrigger className="w-full md:h-14! rounded border-[#0000003B]">
                          <SelectValue placeholder="Giới tính" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="nam">Nam</SelectItem>
                          <SelectItem value="nu">Nữ</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Date of birth field visible but not part of payload */}
              <DatePicker
                className="w-full md:h-14 border-[#0000003B] justify-between rounded"
                placeholder="Ngày sinh"
              />
            </div>

            {/* Column 2 - address etc (NOT in payload) */}
            <div className="grid grid-cols-1 gap-3 md:gap-6">
              {/* City */}
              <Select>
                <SelectTrigger className="w-full md:h-14! rounded border-[#0000003B]">
                  <SelectValue placeholder="Tỉnh/Thành phố" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hn">Hà Nội</SelectItem>
                  <SelectItem value="hcm">Tp. Hồ Chí Minh</SelectItem>
                </SelectContent>
              </Select>
              {/* Ward */}
              <Select>
                <SelectTrigger className="w-full md:h-14! rounded border-[#0000003B]">
                  <SelectValue placeholder="Phường/Xã" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hd">Hà Đông</SelectItem>
                  <SelectItem value="cg">Cầu Giấy</SelectItem>
                </SelectContent>
              </Select>
              <Input
                placeholder="Địa chỉ"
                className="rounded md:h-14 border-[#0000003B]"
              />
              <Input
                placeholder="Số điện thoại"
                className="rounded md:h-14 border-[#0000003B]"
              />
              {/* Quyền hạn - still hidden / optional future */}
            </div>

            {/* Column 3 - includes agency select (co_quan_id) */}
            <div className="grid grid-cols-1 gap-3 md:gap-6">
              <FormField
                control={form.control}
                name="chuc_vu"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="Chức vụ"
                        className="rounded md:h-14 border-[#0000003B]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Input
                placeholder="Phòng ban"
                className="rounded md:h-14 border-[#0000003B]"
              />
              {/* Agency select bound to co_quan_id */}
              <FormField
                control={form.control}
                name="co_quan_id"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={loadingAgencies}
                      >
                        <SelectTrigger className="w-full md:h-14! rounded border-[#0000003B]">
                          <SelectValue
                            placeholder={
                              loadingAgencies ? "Đang tải..." : "Cơ quan"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent>
                          {agencies.map((a) => (
                            <SelectItem key={a.id} value={a.id}>
                              {a.ten_co_quan}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Working time date - not in payload */}
              <DatePicker
                className="w-full md:h-14 border-[#0000003B] justify-between rounded"
                placeholder="Thời gian công tác"
              />
            </div>

            <DialogFooter className="md:col-span-3 mt-4">
              {/* <DialogClose asChild> */}
              <Button
                type="submit"
                className="rounded-full min-w-[218px]"
                disabled={submitting}
              >
                {submitting ? "Đang tạo..." : "Tạo người dùng"}
              </Button>
              {/* </DialogClose> */}
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
