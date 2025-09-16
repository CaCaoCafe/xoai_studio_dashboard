"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { EyeOff, MoveLeft, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { publicDocuments } from "../../public-docs-data";
import { Viewer, Worker } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";

interface PublicDocDetailProps {
  id: string;
}

export default function PublicDocDetail({ id }: PublicDocDetailProps) {
  const publicDocs = publicDocuments;
  const document = publicDocs.find((doc) => doc.id === id);
  const defaultLayoutPluginInstance = defaultLayoutPlugin();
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
            >
              <Trash2 />
              Xóa văn bản
            </Button>
            <Button
              className="rounded-full text-[#006FFF] border-[#006FFF] hover:bg-[#006FFF]/20 hover:text-[#006FFF]"
              variant="outline"
            >
              <EyeOff />
              Ẩn văn bản
            </Button>
            <Button className="rounded-full bg-[#006FFF] hover:bg-[#006FFF]/75">
              <Pencil />
              Chỉnh sửa văn bản
            </Button>
          </div>
        </div>
      </SitebarHeader>

      <div className="flex-1 flex flex-col gap-6 p-4 mx-12 lg:mx-16">
        <h1 className="text-2xl font-medium uppercase">{document?.tieu_de}</h1>

        <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
          <Viewer
            fileUrl="/documents/1834-QD-BYT.pdf"
            plugins={[
              // Register plugins
              defaultLayoutPluginInstance,
            ]}
          />
        </Worker>
      </div>
    </>
  );
}
