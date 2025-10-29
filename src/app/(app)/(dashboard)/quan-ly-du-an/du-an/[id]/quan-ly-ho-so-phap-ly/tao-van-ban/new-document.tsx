"use client";

import { Icons } from "@/components/icons";
import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/kibo-ui/dropzone";
import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { FileText, MoveLeft, UploadIcon, X } from "lucide-react";
import { useState } from "react";

export default function NewDocument() {
  const { toggleRightSidebar } = useSidebar();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const getFileIcon = () => {
    if (!uploadedFile) return null;
    
    const fileName = uploadedFile.name.toLowerCase();
    
    if (fileName.endsWith('.pdf')) {
      return <Icons.pdf className="size-10" />;
    } else if (fileName.endsWith('.doc') || fileName.endsWith('.docx')) {
      return <Icons.file_doc className="size-10" />;
    } else if (fileName.endsWith('.xls') || fileName.endsWith('.xlsx')) {
      return <Icons.file_excel className="size-10" />;
    } else if (fileName.endsWith('.ppt') || fileName.endsWith('.pptx')) {
      return <Icons.file_powerpoint className="size-10" />;
    }
    
    return <FileText size={20} className="text-primary" />;
  };

  return (
    <>
      <SitebarHeader showTrigger={false}>
        <div className="grid grid-cols-1 gap-3 w-full">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <Button variant="ghost" size="icon" asChild>
                <a href=".">
                  <MoveLeft className="size-5" />
                </a>
              </Button>
              <h1 className="text-xl font-medium line-clamp-1">
                Tạo văn bản mới
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button variant="outline" className="border-[#0000003B]" asChild>
                <a href=".">Hủy bỏ</a>
              </Button>
              <Button>Tạo văn bản</Button>

              <Button
                size="icon"
                variant="outline"
                className="border-[#0000003B] shadow-sm [&_svg]:size-5!"
                onClick={() => toggleRightSidebar()}
              >
                <Icons.ai />
              </Button>
            </div>
          </div>
        </div>
      </SitebarHeader>

      {/* form */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-3xl mx-auto">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="doc-name">Tên văn bản</FieldLabel>
              <Input id="doc-name" placeholder="Tên văn bản" className="border-[#0000003B]"/>
            </Field>

            <Field>
              <FieldLabel htmlFor="doc-group">
                <span className="text-destructive">*</span> Chọn nơi bạn muốn lưu văn bản này
              </FieldLabel>
              <Input id="doc-group" placeholder="Nhóm văn bản" className="border-[#0000003B]"/>
            </Field>

            {/* File Preview */}
            {uploadedFile && (
              <Field>
                <FieldLabel>File đã chọn</FieldLabel>
                <div className="border border-[#0000003B] rounded-lg p-4 bg-muted/50">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="flex items-center justify-center shrink-0">
                        {getFileIcon()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">
                          {uploadedFile.name}
                        </p>
                        <p className="text-muted-foreground text-xs">
                          {(uploadedFile.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="shrink-0 hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => setUploadedFile(null)}
                    >
                      <X size={18} />
                    </Button>
                  </div>
                </div>
              </Field>
            )}

            <Field>
              <Dropzone
                onDrop={(files) => {
                  if (files.length > 0) {
                    setUploadedFile(files[0]);
                  }
                }}
                accept={{
                  // PDF
                  "application/pdf": [".pdf"],
                  // Word
                  "application/msword": [".doc"],
                  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
                  // Excel
                  "application/vnd.ms-excel": [".xls"],
                  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
                  // PowerPoint
                  "application/vnd.ms-powerpoint": [".ppt"],
                  "application/vnd.openxmlformats-officedocument.presentationml.presentation": [".pptx"],
                }}
                maxSize={10 * 1024 * 1024} // 10MB
                maxFiles={1}
                className="border-[#0000003B] border-dashed"
              >
                <DropzoneEmptyState>
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="flex size-12 items-center justify-center rounded-full bg-rose-50 text-rose-500 mb-4">
                      <UploadIcon size={24} />
                    </div>
                    <p className="font-medium text-sm mb-1">
                      Kéo và thả hoặc{" "}
                      <span className="text-rose-500">chọn file từ thiết bị</span>{" "}
                      để tải lên
                    </p>
                  </div>
                </DropzoneEmptyState>
                <DropzoneContent />
              </Dropzone>
            </Field>
          </FieldGroup>
        </div>
      </div>
    </>
  );
}
