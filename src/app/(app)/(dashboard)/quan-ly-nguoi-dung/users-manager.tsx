"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import data from "./danh_sach_nguoi_dung.json";
import PaginationControl from "@/components/pagination-control";
import { useState } from "react";
import AddNewUserDialog from "./add-new-user-dialog";
import UserDetailDialog from "./user-detail-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import useSWR from "swr";
import { getAllUsers } from "@/lib/data/nguoi-dung";

export type User = {
  ten: string;
  quyen_han: string;
  phong_ban: string;
  co_quan: string;
  chuc_vu?: string;
  ngay_sinh: string;
  so_dien_thoai: string;
  thoi_gian_cong_tac: string;
  gioi_tinh?: string;
  dia_chi?: string;
  tinh_thanh?: string;
  phuong_xa?: string;
};

interface UsersManagerPageProps {
  page: number;
}

export default function UsersManagerPage({ page }: UsersManagerPageProps) {
  const PAGE_SIZE = 20;
  const [currentPage, setCurrentPage] = useState(page);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const [isCreateAgencyOpen, setIsCreateAgencyOpen] = useState(false);
  const [agencyName, setAgencyName] = useState("");

  const [isCreateDepartmentOpen, setIsCreateDepartmentOpen] = useState(false);
  const [departmentName, setDepartmentName] = useState("");

  const {
    data: data2,
    error,
    isLoading,
  } = useSWR(
    ["nguoi-dung", page, PAGE_SIZE],
    ([, page, size]) => getAllUsers(page, size),
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  const [users, setUsers] = useState<User[]>(data as User[]);
  const totalItems = users.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, totalItems);
  const pagedData = users.slice(startIndex, endIndex);

  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Quản lý người dùng</h1>
          <div className="flex flex-wrap items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="rounded-full border-primary text-primary"
                >
                  <Plus />
                  Tùy chọn tạo
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setIsCreateAgencyOpen(true)}>
                  <Plus className="text-primary" /> Tạo cơ quan
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => setIsCreateDepartmentOpen(true)}
                >
                  <Plus className="text-primary" /> Tạo phòng ban
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <AddNewUserDialog />
          </div>
        </div>
      </SitebarHeader>

      <Table>
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[60px] text-center">STT</TableHead>
            <TableHead>Tên</TableHead>
            <TableHead>Quyền hạn</TableHead>
            <TableHead>Phòng Ban</TableHead>
            <TableHead>Cơ Quan</TableHead>
            <TableHead>Ngày sinh</TableHead>
            <TableHead>Số điện thoại</TableHead>
            <TableHead>Thời gian công tác</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pagedData.map((item, idx) => (
            <TableRow
              key={`${item.so_dien_thoai}-${idx}`}
              className="cursor-pointer hover:bg-muted/50"
              onClick={() => {
                const absoluteIndex = startIndex + idx;
                setSelectedIndex(absoluteIndex);
                setSelectedUser(users[absoluteIndex]);
                setDetailOpen(true);
              }}
            >
              <TableCell className="font-medium text-center">
                {startIndex + idx + 1}
              </TableCell>
              <TableCell>{item.ten}</TableCell>
              <TableCell>{item.quyen_han}</TableCell>
              <TableCell>{item.phong_ban}</TableCell>
              <TableCell>{item.co_quan}</TableCell>
              <TableCell>{item.ngay_sinh}</TableCell>
              <TableCell>{item.so_dien_thoai}</TableCell>
              <TableCell>{item.thoi_gian_cong_tac}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* pagination */}
      <div className="mt-4 flex justify-center p-6">
        <PaginationControl
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      <UserDetailDialog
        open={detailOpen}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedIndex(null);
          }
          setDetailOpen(open);
        }}
        user={selectedUser}
        options={{
          quyenHan: Array.from(
            new Set(users.map((u) => u.quyen_han).filter(Boolean))
          ),
          phongBan: Array.from(
            new Set(users.map((u) => u.phong_ban).filter(Boolean))
          ),
          coQuan: Array.from(
            new Set(users.map((u) => u.co_quan).filter(Boolean))
          ),
          tinhThanh: ["Thanh Hóa", "Hà Nội", "TP. Hồ Chí Minh"],
          phuongXa: [
            "Phường Điện Biên Phủ",
            "Phường Tràng Tiền",
            "Xã Đa Phước",
          ],
        }}
        onSave={(updated) => {
          if (selectedIndex === null) return;
          setUsers((prev) => {
            const next = [...prev];
            next[selectedIndex] = updated;
            return next;
          });
          setSelectedUser(updated);
          setDetailOpen(false);
        }}
      />

      {/* Create Agency Dialog */}
      <Dialog open={isCreateAgencyOpen} onOpenChange={setIsCreateAgencyOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Tạo cơ quan
            </DialogTitle>
            <DialogDescription className="hidden">
              Nhập tên cơ quan để tạo mới trong hệ thống.
            </DialogDescription>
          </DialogHeader>

          <Input
            placeholder="Tên cơ quan"
            className="h-14 rounded"
            value={agencyName}
            onChange={(e) => setAgencyName(e.target.value)}
          />

          <DialogFooter>
            <DialogClose asChild>
              <Button
                className="bg-primary text-white hover:bg-primary/90 rounded-full"
                onClick={() => {
                  setIsCreateAgencyOpen(false);
                  setAgencyName("");
                }}
              >
                Tạo cơ quan
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Department Dialog */}
      <Dialog
        open={isCreateDepartmentOpen}
        onOpenChange={setIsCreateDepartmentOpen}
      >
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Tạo phòng ban
            </DialogTitle>
            <DialogDescription className="hidden">
              Nhập tên phòng ban để tạo mới trong hệ thống.
            </DialogDescription>
          </DialogHeader>

          <Input
            placeholder="Tên phòng ban"
            className="h-14 rounded"
            value={departmentName}
            onChange={(e) => setDepartmentName(e.target.value)}
          />

          <DialogFooter>
            <DialogClose asChild>
              <Button
                className="bg-primary text-white hover:bg-primary/90 rounded-full"
                onClick={() => {
                  setIsCreateAgencyOpen(false);
                  setAgencyName("");
                }}
              >
                Tạo phòng ban
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
