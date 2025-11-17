"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useTacnhan } from "@/hooks/use-tacnhan";
import {
  assignTacnhanToNguoidung,
  deleteUser,
  getUserById,
  unassignTacnhanFromNguoidung,
} from "@/lib/data/nguoi-dung";
import { getErrorMessage } from "@/lib/error-message";
import ButtonGroup from "@mui/material/ButtonGroup";
import {
  Check,
  Loader,
  Loader2,
  MoveLeft,
  Pen,
  Pencil,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import useSWR from "swr";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/app/(app)/auth-provider";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";

interface UserDetailPageProps {
  id: string;
}

export default function UserDetailPage({ id }: UserDetailPageProps) {
  const { user: authUser } = useAuth();
  const router = useRouter();
  const { data, error, isLoading, mutate } = useSWR(
    ["nguoi-dung", id],
    ([, id]) => getUserById(id),
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const { tacnhans, isLoading: loadingTacnhan } = useTacnhan();

  const [removingTacnhan, setRemovingTacnhan] = useState<string | null>(null);
  const [addingTacnhan, setAddingTacnhan] = useState(false);
  const [selectedTacnhanId, setSelectedTacnhanId] = useState<string>("");

  if (error) {
    return (
      <div className="h-full flex gap-2 items-center justify-center">
        <span className="text-lg">
          {getErrorMessage(
            (error as any)?.response?.data?.detail ||
              "Có lỗi xảy ra, vui lòng thử lại."
          )}
        </span>
      </div>
    );
  }

  if (isLoading || !data) {
    return (
      <div className="h-full flex gap-2 items-center justify-center">
        <Loader className="animate-spin" />
        <span className="text-lg">Đang tải dữ liệu...</span>
      </div>
    );
  }

  const handleRemoveTacnhan = async (tacnhanId: string) => {
    if (!data) return;

    setRemovingTacnhan(tacnhanId);

    toast.promise(unassignTacnhanFromNguoidung(data.id, tacnhanId), {
      loading: "Đang xử lý...",
      success: () => {
        mutate();
        setRemovingTacnhan(null);
        return "Gỡ tác nhân thành công!";
      },
      error: (e) => {
        const message = getErrorMessage(
          e?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại."
        );
        setRemovingTacnhan(null);
        return message;
      },
    });
  };

  const handleAddTacnhan = async (tacnhanId: string) => {
    if (!data || !tacnhanId) return;
    if (data.tac_nhan.some((t) => t.id === tacnhanId)) {
      toast.error("Tác nhân đã được gán cho người dùng này");
      setSelectedTacnhanId("");
      return;
    }

    setAddingTacnhan(true);
    toast.promise(assignTacnhanToNguoidung(data.id, tacnhanId), {
      loading: "Đang xử lý...",
      success: () => {
        const addedTacnhan = tacnhans.find((t) => t.id === tacnhanId);
        if (!addedTacnhan) return;

        setSelectedTacnhanId("");
        setAddingTacnhan(false);
        mutate();
        return "Gán tác nhân thành công!";
      },
      error: (e) => {
        const message = getErrorMessage(
          e?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại."
        );
        setAddingTacnhan(false);
        return message;
      },
    });
  };

  const handleDelete = async () => {
    if (!data) return;

    if (authUser?.id === data.id)
      return toast.error("Không thể xóa chính bạn.");

    setDeleting(true);
    toast.promise(deleteUser(data.id), {
      loading: "Đang xử lý...",
      success: () => {
        setDeleting(false);
        setIsConfirmDeleteOpen(false);
        router.back();
        return "Xóa người dùng thành công";
      },
      error: (e) => {
        setDeleting(false);
        const message = getErrorMessage(
          e?.response?.data?.detail || "Có lỗi xảy ra, vui lòng thử lại sau."
        );
        return message;
      },
    });
  };

  return (
    <>
      <SitebarHeader showTrigger={false} className="border-none">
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
                Thông tin người dùng
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button
                variant="outline"
                className="border-primary text-primary"
                onClick={() => setIsConfirmDeleteOpen(true)}
              >
                Xóa người dùng
              </Button>
            </div>
          </div>
        </div>
      </SitebarHeader>

      <div className="px-4 pt-2 pb-4 border-b">
        <div className="flex flex-col md:flex-row gap-4">
          <Avatar className="rounded size-32">
            <AvatarImage src="/images/user-avt.svg" />
            <AvatarFallback>{data.ten.charAt(0)}</AvatarFallback>
          </Avatar>

          <div className="flex-1 flex flex-col gap-2 justify-between">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              <div className="flex flex-col gap-2">
                <p>
                  Họ tên: <span className="font-medium">{data.ten}</span>
                </p>
                <p>
                  Chức vụ:{" "}
                  <span className="font-medium">{data.chuc_vu || "-"}</span>
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <p>
                  Giới tính:{" "}
                  <span className="font-medium">{data.gioi_tinh || "-"}</span>
                </p>
                <p>
                  Phòng ban:{" "}
                  <span className="font-medium">
                    {data.co_quan?.ten_co_quan || "-"}
                  </span>
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <p>
                  Email:{" "}
                  <span className="font-medium break-all">{data.email}</span>
                </p>
              </div>
            </div>
            <Button
              asChild
              className="w-fit border-[#0000003B]"
              variant="outline"
            >
              <a
                href={`/quan-tri-he-thong/quan-ly-nguoi-dung/${id}/sua-thong-tin`}
                className="flex items-center gap-2"
              >
                <Pencil />
                <span className="whitespace-normal line-clamp-1">
                  Chỉnh sửa thông tin
                </span>
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex flex-wrap gap-2 items-center">
          <h2 className="text-lg font-semibold">Tác nhân đang sử dụng:</h2>

          <Combobox
            options={tacnhans
              .filter((t) => !data?.tac_nhan.some((ut) => ut.id === t.id))
              .map((t) => ({
                value: t.id,
                label: t.ten,
              }))}
            value={selectedTacnhanId}
            onValueChange={(value) => {
              setSelectedTacnhanId(value);
              if (value) {
                handleAddTacnhan(value);
              }
            }}
            placeholder="Gán tác nhân"
            searchPlaceholder="Tìm kiếm tác nhân..."
            emptyText="Không tìm thấy tác nhân"
            disabled={loadingTacnhan || addingTacnhan}
            triggerClassName="h-6 text-sm"
          />
        </div>

        <div className="mt-4 grid grid-col-1 gap-6">
          {data.tac_nhan.length === 0 && (
            <span>Người dùng này chưa được gán tác nhân nào.</span>
          )}

          {data.tac_nhan.length > 0 &&
            data.tac_nhan.map((tac_nhan) => (
              <ButtonGroup
                key={tac_nhan.id}
                className="w-full justify-between items-center"
              >
                <Button
                  size="lg"
                  variant="ghost"
                  className="flex-1 flex flex-col gap-1 justify-start items-start p-2 h-auto hover:bg-transparent text-start"
                >
                  <span className="whitespace-normal line-clamp-1">
                    {tac_nhan.ten}
                  </span>
                  <span className="text-sm text-muted-foreground whitespace-normal line-clamp-1">
                    {tac_nhan.mo_ta}
                  </span>
                </Button>
                <Button
                  size="icon-sm"
                  variant="default"
                  className="size-6"
                  onClick={() => handleRemoveTacnhan(tac_nhan.id)}
                  disabled={!!removingTacnhan}
                >
                  {removingTacnhan === tac_nhan.id ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <XIcon className="size-4" />
                  )}
                </Button>
              </ButtonGroup>
            ))}
        </div>
      </div>

      {/* Delete User Dialog */}
      <Dialog
        open={isConfirmDeleteOpen}
        onOpenChange={(open) => setIsConfirmDeleteOpen(open)}
      >
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Thông báo
            </DialogTitle>
            <DialogDescription>
              Bạn có chắc chắn muốn xóa người dùng này không?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="pt-2">
            <DialogClose asChild>
              <Button variant="outline">Hủy</Button>
            </DialogClose>
            <Button onClick={handleDelete} disabled={deleting}>
              {deleting ? (
                <>
                  <Spinner />
                  Đang xử lý...
                </>
              ) : (
                <>Xóa người dùng</>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
