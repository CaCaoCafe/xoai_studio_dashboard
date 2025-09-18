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

export default function AddNewUserDialog() {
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
          <div className="grid grid-cols-1 gap-3 md:gap-6">
            <Input
              placeholder="Email"
              className="rounded md:h-14 border-[#0000003B]"
            />
            <Input
              type="password"
              placeholder="Mật khẩu"
              className="rounded md:h-14 border-[#0000003B]"
            />
            <Input
              placeholder="Họ và tên"
              className="rounded md:h-14 border-[#0000003B]"
            />
            <Select>
              <SelectTrigger className="w-full md:h-14! rounded border-[#0000003B]">
                <SelectValue placeholder="Giới tính" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nam">Nam</SelectItem>
                <SelectItem value="nu">Nữ</SelectItem>
              </SelectContent>
            </Select>

            {/* <DatePicker
              className="w-full md:h-14 border-[#0000003B] justify-between rounded"
              placeholder="Ngày sinh"
            /> */}
          </div>

          <div className="grid grid-cols-1 gap-3 md:gap-6">
            <Select>
              <SelectTrigger className="w-full md:h-14! rounded border-[#0000003B]">
                <SelectValue placeholder="Tỉnh/Thành phố" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hn">Hà Nội</SelectItem>
                <SelectItem value="hcm">Tp. Hồ Chí Minh</SelectItem>
              </SelectContent>
            </Select>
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
            {/* <Select>
              <SelectTrigger className="w-full md:h-14! rounded border-[#0000003B]">
                <SelectValue placeholder="Quyền hạn" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="quan_tri_vien">Quản trị viên</SelectItem>
                <SelectItem value="can_bo">Cán bộ</SelectItem>
              </SelectContent>
            </Select> */}
          </div>

          <div className="grid grid-cols-1 gap-3 md:gap-6">
            <Input
              placeholder="Chức vụ"
              className="rounded md:h-14 border-[#0000003B]"
            />
            <Input
              placeholder="Phòng ban"
              className="rounded md:h-14 border-[#0000003B]"
            />
            <Input
              placeholder="Cơ quan"
              className="rounded md:h-14 border-[#0000003B]"
            />
            <DatePicker
              className="w-full md:h-14 border-[#0000003B] justify-between rounded"
              placeholder="Thời gian công tác"
            />
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button className="rounded-full min-w-[218px]">
              Tạo người dùng
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
