"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import {
  Eye,
  EyeOff,
  Loader,
  MoveLeft,
  Pencil,
  Trash2,
  Upload,
} from "lucide-react";
import Link from "next/link";
import { publicDocuments } from "../../public-docs-data";
import { Viewer, Worker } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import PDFIcon from "#/images/pdf.svg";
import useSWR from "swr";
import { getDocumentById } from "@/lib/data/van-ban";

interface PublicDocDetailProps {
  id: string;
}

export default function PublicDocDetail({ id }: PublicDocDetailProps) {
  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  const { data, isLoading, error } = useSWR(
    ["chi-tiet-van-ban", id],
    ([, id]) => getDocumentById(id),
    { revalidateOnFocus: false, shouldRetryOnError: false }
  );

  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  if (isLoading) {
    return (
      <>
        <SitebarHeader>
          <div className="flex w-full items-center justify-between">
            <Button
              className="rounded-full text-primary hover:text-primary hover:bg-sidebar-accent/50"
              variant="ghost"
              asChild
            >
              <Link href={"/danh-sach-van-ban-cong-khai"}>
                <MoveLeft />
                Trở về trang trước
              </Link>
            </Button>
          </div>
        </SitebarHeader>

        <div className="flex-1 flex flex-col gap-6 p-4 mx-12 lg:mx-16 items-center justify-center">
          <div className="flex items-center gap-2">
            <Loader className="size-5 animate-spin" />
            Đang tải dữ liệu...
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <SitebarHeader>
          <div className="flex w-full items-center justify-between">
            <Button
              className="rounded-full text-primary hover:text-primary hover:bg-sidebar-accent/50"
              variant="ghost"
              asChild
            >
              <Link href={"/danh-sach-van-ban-cong-khai"}>
                <MoveLeft />
                Trở về trang trước
              </Link>
            </Button>
          </div>
        </SitebarHeader>

        <div className="flex-1 flex flex-col gap-6 p-4 mx-12 lg:mx-16 items-center justify-center">
          <div className="flex items-center gap-2">
            Có lỗi xảy ra, vui lòng thử lại sau.
          </div>
        </div>
      </>
    );
  }

  if (!data) {
    return (
      <>
        <SitebarHeader>
          <div className="flex w-full items-center justify-between">
            <Button
              className="rounded-full text-primary hover:text-primary hover:bg-sidebar-accent/50"
              variant="ghost"
              asChild
            >
              <Link href={"/danh-sach-van-ban-cong-khai"}>
                <MoveLeft />
                Trở về trang trước
              </Link>
            </Button>
          </div>
        </SitebarHeader>

        <div className="flex-1 flex flex-col gap-6 p-4 mx-12 lg:mx-16">
          <p className="text-xl text-muted-foreground font-medium">
            Không tìm thấy văn bản
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <Button
            className="rounded-full text-primary hover:text-primary hover:bg-sidebar-accent/50"
            variant="ghost"
            asChild
          >
            <Link href={"/danh-sach-van-ban-cong-khai"}>
              <MoveLeft />
              Trở về trang trước
            </Link>
          </Button>

          <div className="flex flex-wrap gap-4">
            <Button
              className="rounded-full text-destructive border-destructive hover:text-destructive hover:bg-destructive/20"
              variant="outline"
              onClick={() => setIsConfirmDeleteOpen(true)}
            >
              <Trash2 />
              Xóa văn bản
            </Button>
            {/* <Button
              className="rounded-full text-[#006FFF] border-[#006FFF] hover:bg-[#006FFF]/20 hover:text-[#006FFF]"
              variant="outline"
              onClick={() => setIsHidden(!isHidden)}
            >
              <EyeOff />
              Ẩn văn bản
            </Button>
            <Button
              className="rounded-full bg-[#006FFF] hover:bg-[#006FFF]/75"
              onClick={() => setIsEditDialogOpen(true)}
            >
              <Pencil />
              Chỉnh sửa văn bản
            </Button> */}
          </div>
        </div>
      </SitebarHeader>

      <div className="flex-1 flex flex-col gap-6 p-4 mx-12 lg:mx-16">
        {isHidden && (
          <span className="flex gap-2 items-center rounded-full w-fit bg-[#e0e0e0] text-[#8f8f8f] py-1 px-4 font-medium">
            <EyeOff className="size-5" />
            Văn bản đang bị ẩn
          </span>
        )}
        <h1 className="text-2xl font-medium uppercase">{data.tieu_de}</h1>

        {data.duong_dan && (
          <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
            <Viewer
              fileUrl={"/api/proxy?url=" + data.duong_dan}
              plugins={[
                // Register plugins
                defaultLayoutPluginInstance,
              ]}
            />
          </Worker>
        )}

        {data.tai_lieu_dinh_kem && (
          <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
            <Viewer
              fileUrl={"/api/v1/van-ban/view-pdf?filepath=" + data.tai_lieu_dinh_kem}
              plugins={[
                // Register plugins
                defaultLayoutPluginInstance,
              ]}
            />
          </Worker>
        )}
      </div>

      <AlertDialog
        open={isConfirmDeleteOpen}
        onOpenChange={setIsConfirmDeleteOpen}
      >
        <AlertDialogContent className="w-[450px]">
          <AlertDialogHeader className="flex items-center justify-center">
            <AlertDialogTitle>Thông báo</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn xóa văn bản này?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:grid sm:grid-cols-2 gap-3 w-full">
            <AlertDialogCancel className="rounded-full">
              Quay lại
            </AlertDialogCancel>
            <AlertDialogAction className="bg-destructive hover:bg-destructive/70 rounded-full">
              Xóa
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="md:min-w-[575px]"
        >
          <DialogHeader>
            <DialogTitle className="text-primary text-xl">
              Chỉnh sửa văn bản
            </DialogTitle>
            <DialogDescription className="hidden">
              Sửa văn bản
            </DialogDescription>
          </DialogHeader>

          <div className="grid w-full gap-1">
            <Label className="text-sm font-medium mb-2" htmlFor="file-title">
              Sửa tiêu đề file
            </Label>
            <Textarea
              id="file-title"
              placeholder="Tiêu đề..."
              className="border-[#0000003B] rounded resize-none max-h-24"
              defaultValue={data.tieu_de ?? ""}
            />
          </div>

          <div className="h-[284px] border-2 border-dashed rounded-2xl border-[#0000003B] p-10 flex flex-col items-center justify-center gap-4">
            <div className="flex flex-col items-center gap-0">
              <Image src={PDFIcon} alt="PDF Icon" className="w-14 h-auto" />
              <span className="font-medium">{data.ma_van_ban}</span>
            </div>
            <Button className="rounded-full !px-6">
              <Upload />
              Tải lên từ thiết bị
            </Button>

            <span className="text-sm text-muted-foreground text-center">
              File tải lên tối đa là 15mb: JPG, PNG, Word, Excel và PowerPoint
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
