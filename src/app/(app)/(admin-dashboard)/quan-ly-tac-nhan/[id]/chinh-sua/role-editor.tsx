"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Spinner } from "@/components/ui/spinner";
import { getTacNhanById } from "@/lib/data/tac-nhan";
import { getErrorMessage } from "@/lib/error-message";
import { Loader, MoveLeft } from "lucide-react";
import useSWR from "swr";

interface RoleEditorProps {
  id: string;
}

export default function RoleEditor({ id }: RoleEditorProps) {
  const { data, error, isLoading, mutate } = useSWR(
    ["tac-nhan", id],
    ([, id]) => getTacNhanById(id),
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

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
                Chỉnh sửa tác nhân
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button
                variant="outline"
                className="border-primary text-primary"
                // onClick={() => setIsConfirmDeleteOpen(true)}
              >
                Xóa tác nhân
              </Button>
              <Button
              // onClick={() => {
              //   form.handleSubmit(onSubmit)();
              // }}
              // disabled={submitting}
              >
                {/* {submitting && <Spinner />}
                {submitting ? "Đang xử lý..." : "Lưu thay đổi"} */}
                Lưu thay đổi
              </Button>
            </div>
          </div>
        </div>
      </SitebarHeader>

      {/* form */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-3xl mx-auto">{/* form here */}</div>
      </div>
    </>
  );
}
