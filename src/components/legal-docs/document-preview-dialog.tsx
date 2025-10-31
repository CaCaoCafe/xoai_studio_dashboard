"use client";

import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { AlertCircle, Pencil, Plus, XIcon } from "lucide-react";
import DocsOriginal from "./docs-detail/docs-original";
import type { LegalDocument } from "@/lib/mock_data/mock_legal_docs";

interface DocumentPreviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  document: LegalDocument | null;
  editUrl?: string;
}

export default function DocumentPreviewDialog({
  open,
  onOpenChange,
  document,
  editUrl,
}: DocumentPreviewDialogProps) {
  const getFileIcon = (fileType: LegalDocument["fileType"]) => {
    switch (fileType) {
      case "powerpoint":
        return <Icons.file_powerpoint />;
      case "img":
        return <Icons.file_img />;
      case "doc":
        return <Icons.file_doc />;
      case "pdf":
        return <Icons.file_pdf />;
      case "excel":
        return <Icons.file_excel />;
      default:
        return <Icons.file_doc />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-full! h-full rounded-none bg-transparent p-0 flex flex-col gap-0"
        showCloseButton={false}
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <DialogHeader className="bg-muted h-fit shrink-0">
          <DialogTitle className="text-2xl p-2">
            {document && (
              <div className="flex items-center gap-2 justify-between">
                <div className="flex items-center gap-2">
                  {getFileIcon(document.fileType)}
                  <p className="text-base line-clamp-1">{document.name}</p>
                </div>

                <div className="flex items-center">
                  <ButtonGroup>
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                          <AlertCircle />
                        </Button>
                      </SheetTrigger>
                      <SheetContent
                        className="overflow-auto [&>button:first-of-type]:hidden"
                        onOpenAutoFocus={(e) => e.preventDefault()}
                      >
                        <SheetHeader className="border-b sticky top-0 bg-background px-4 py-2">
                          <SheetTitle className="font-semibold flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {getFileIcon(document.fileType)}
                              <p className="text-base line-clamp-1">
                                {document.name}
                              </p>
                            </div>
                            <SheetClose asChild>
                              <Button variant="ghost" size="icon-sm">
                                <XIcon />
                              </Button>
                            </SheetClose>
                          </SheetTitle>
                          <SheetDescription className="hidden">
                            Lịch sử hoạt động của văn bản
                          </SheetDescription>
                        </SheetHeader>
                        <h2 className="px-4 py-2 font-semibold">Hoạt động</h2>
                        <div className="grid flex-1 auto-rows-min gap-6 px-4 pb-4">
                          <div className="grid gap-3">
                            <h2 className="text-muted-foreground font-medium">
                              Tuần này
                            </h2>
                            <div className="flex items-startr gap-2">
                              <Pencil className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>Bạn</strong> vừa chỉnh sửa văn bản
                                  này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="grid gap-3">
                            <h2 className="text-muted-foreground font-medium">
                              Tháng này
                            </h2>
                            <div className="flex items-startr gap-2">
                              <Pencil className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>tranvanlan@gmail.com</strong> vừa
                                  chỉnh sửa văn bản này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>

                            <div className="flex items-startr gap-2">
                              <Pencil className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>tranvanlan@gmail.com</strong> vừa
                                  chỉnh sửa văn bản này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>

                            <div className="flex items-startr gap-2">
                              <Pencil className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>tranvanlan@gmail.com</strong> vừa
                                  chỉnh sửa văn bản này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>

                            <div className="flex items-startr gap-2">
                              <Plus className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>Bạn</strong> vừa tạo văn bản này vừa
                                  vừa chỉnh sửa văn bản này vừa vừa chỉnh sửa
                                  văn bản này vừa vừa chỉnh sửa văn bản này vừa
                                  vừa chỉnh sửa văn bản này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="grid gap-3">
                            <h2 className="text-muted-foreground font-medium">
                              Tháng này
                            </h2>
                            <div className="flex items-startr gap-2">
                              <Pencil className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>tranvanlan@gmail.com</strong> vừa
                                  chỉnh sửa văn bản này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>

                            <div className="flex items-startr gap-2">
                              <Pencil className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>tranvanlan@gmail.com</strong> vừa
                                  chỉnh sửa văn bản này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>

                            <div className="flex items-startr gap-2">
                              <Pencil className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>tranvanlan@gmail.com</strong> vừa
                                  chỉnh sửa văn bản này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>

                            <div className="flex items-startr gap-2">
                              <Plus className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>Bạn</strong> vừa tạo văn bản này vừa
                                  vừa chỉnh sửa văn bản này vừa vừa chỉnh sửa
                                  văn bản này vừa vừa chỉnh sửa văn bản này vừa
                                  vừa chỉnh sửa văn bản này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="grid gap-3">
                            <h2 className="text-muted-foreground font-medium">
                              Tháng này
                            </h2>
                            <div className="flex items-startr gap-2">
                              <Pencil className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>tranvanlan@gmail.com</strong> vừa
                                  chỉnh sửa văn bản này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>

                            <div className="flex items-startr gap-2">
                              <Pencil className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>tranvanlan@gmail.com</strong> vừa
                                  chỉnh sửa văn bản này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>

                            <div className="flex items-startr gap-2">
                              <Pencil className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>tranvanlan@gmail.com</strong> vừa
                                  chỉnh sửa văn bản này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>

                            <div className="flex items-startr gap-2">
                              <Plus className="size-5 text-primary mt-1 shrink-0" />
                              <div className="flex flex-col">
                                <p className="text-sm font-medium">
                                  <strong>Bạn</strong> vừa tạo văn bản này vừa
                                  vừa chỉnh sửa văn bản này vừa vừa chỉnh sửa
                                  văn bản này vừa vừa chỉnh sửa văn bản này vừa
                                  vừa chỉnh sửa văn bản này
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  14:30 24/10/2025
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </SheetContent>
                    </Sheet>
                    {editUrl && (
                      <Button variant="ghost" size="icon-sm" asChild>
                        <a href={editUrl}>
                          <Pencil />
                        </a>
                      </Button>
                    )}
                  </ButtonGroup>

                  <DialogClose asChild>
                    <Button variant="ghost" size="icon-sm">
                      <XIcon />
                    </Button>
                  </DialogClose>
                </div>
              </div>
            )}
          </DialogTitle>
          <DialogDescription className="hidden">
            Preview văn bản
          </DialogDescription>
        </DialogHeader>

        {/* doc-viewer */}
        <div className="flex-1 w-full overflow-auto flex justify-center items-center">
          {document && (
            <div className="w-full max-w-3xl h-full">
              <DocsOriginal fileUrl={document.fileUrl} />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

