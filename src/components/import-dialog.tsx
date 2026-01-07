"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Upload, XIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/kibo-ui/dropzone";
import { FileIcon, defaultStyles } from "react-file-icon";

interface ImportDialogProps {
  title: string;
  trigger?: React.ReactNode;
  onSubmit?: (file: File) => Promise<void>;
}

export function ImportDialog({ title, trigger, onSubmit }: ImportDialogProps) {
  const [open, setOpen] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDrop = (acceptedFiles: File[]) => {
    setFiles(acceptedFiles);
  };

  const handleSubmit = async () => {
    if (files.length === 0) {
      toast.error("Vui lòng chọn file để tải lên");
      return;
    }

    setIsSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit(files[0]);
        // setOpen(false);
        setFiles([]);
      } else {
        // Default behavior if no onSubmit provided
        toast.success("Tải lên tệp tin thành công!");
      }
    } catch (error: any) {
      // Error handling is done in the onSubmit function
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) {
          setFiles([]);
        }
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">{title}</DialogTitle>
        </DialogHeader>

        <div className="py-4">
          <Dropzone
            src={files.length > 0 ? files : undefined}
            onDrop={handleDrop}
            maxFiles={1}
            accept={{
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
                [".xlsx"],
              "application/vnd.ms-excel": [".xls"],
              "text/csv": [".csv"],
            }}
            className="min-h-60 border-dashed whitespace-normal!"
            disabled={isSubmitting}
          >
            <DropzoneEmptyState>
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="flex size-16 items-center justify-center rounded-full bg-[#FFF4ED] text-[#B54F2C]">
                  <Upload className="size-5" />
                </div>
                <p className="text-base">
                  <span className="text-[#0066CC] font-medium">
                    Chọn file từ thiết bị hoặc kéo thả
                  </span>{" "}
                  <span className="text-muted-foreground">để tải lên</span>
                </p>
              </div>
            </DropzoneEmptyState>
            <DropzoneContent>
              {files.length > 0 && (
                <div className="flex flex-col items-center justify-center gap-4">
                  <div className="relative shrink-0 size-16 bg-secondary flex items-center justify-center rounded-md border">
                    <span
                      className="rounded-full absolute bg-destructive/25 -top-2 -right-2 cursor-pointer p-1 size-5"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFiles([]);
                      }}
                    >
                      <XIcon className="size-3" strokeWidth={3} />
                    </span>
                    <div className="shrink-0 [&_svg]:size-12! ">
                      <FileIcon
                        extension={files[0].name.split(".").pop() || ""}
                        {...defaultStyles[
                          files[0].name
                            .split(".")
                            .pop() as keyof typeof defaultStyles
                        ]}
                      />
                    </div>
                  </div>
                  <p className="font-medium text-base text-center">
                    {files[0].name}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Kéo thả hoặc click để thay đổi file
                  </p>
                </div>
              )}
            </DropzoneContent>
          </Dropzone>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" disabled={isSubmitting}>
              Hủy bỏ
            </Button>
          </DialogClose>
          <Button
            className="bg-[#B54F2C]"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Đang xử lý..." : "Đồng ý"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
