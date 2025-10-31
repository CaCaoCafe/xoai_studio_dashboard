"use client";

import { Icons } from "@/components/icons";
import PaginationControl from "@/components/pagination-control";
import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChevronDown, PencilLine, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  MOCK_LEGAL_DOCS,
  type LegalDocument,
} from "@/lib/mock_data/mock_legal_docs";
import DocumentPreviewDialog from "@/components/legal-docs/document-preview-dialog";

interface ProjectsManagerPageProps {
  id: string;
  page: number;
}

const ITEMS_PER_PAGE = 10;

export default function LegalDocsManager({
  id,
  page,
}: ProjectsManagerPageProps) {
  const router = useRouter();
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<LegalDocument | null>(null);
  const { toggleRightSidebar } = useSidebar();

  const [currentPage, setCurrentPage] = useState(page);

  // Calculate pagination
  const totalPages = Math.ceil(MOCK_LEGAL_DOCS.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentDocs = MOCK_LEGAL_DOCS.slice(startIndex, endIndex);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    router.push(
      `/quan-ly-du-an/du-an/${id}/quan-ly-ho-so-phap-ly?trang=${newPage}`
    );
  };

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
    <>
      <SitebarHeader showTrigger={false}>
        <div className="grid grid-cols-1 gap-3 w-full">
          <div className="flex flex-col md:flex-row gap-1 w-full justify-between">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-xl font-medium line-clamp-1">
                Quản lý Hồ Sơ Pháp Lý
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button asChild>
                <a
                  href={`/quan-ly-du-an/du-an/${id}/quan-ly-ho-so-phap-ly/tao-van-ban`}
                >
                  <Plus />
                  Thêm văn bản mới
                </a>
              </Button>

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

          <div className="flex flex-wrap gap-2">
            <ButtonGroup>
              <Button variant="outline" size="sm">
                Ngày cập nhật:
              </Button>
              <Button variant="outline" size="sm" className="text-primary">
                Hôm nay <ChevronDown />
              </Button>
            </ButtonGroup>

            <ButtonGroup>
              <Button variant="outline" size="sm">
                Người tạo:
              </Button>
              <Button variant="outline" size="sm" className="text-primary">
                Hoàng Anh <ChevronDown />
              </Button>
            </ButtonGroup>

            <ButtonGroup>
              <Button variant="outline" size="sm">
                Nhóm văn bản:
              </Button>
              <Button variant="outline" size="sm" className="text-primary">
                Chủ đầu tư <ChevronDown />
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </SitebarHeader>

      <Table className="h-full">
        <TableHeader className="bg-sidebar">
          <TableRow>
            <TableHead className="w-[60px] text-center">STT</TableHead>
            <TableHead>Tên văn bản</TableHead>
            <TableHead>Cập nhật</TableHead>
            <TableHead>Người tạo</TableHead>
            <TableHead>Nhóm văn bản</TableHead>
            <TableHead>Hành động</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {currentDocs.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} className="text-center p-4">
                <div className="flex flex-col items-center gap-4 text-muted-foreground">
                  <Icons.empty />
                  <span>Không có dữ liệu</span>
                </div>
              </TableCell>
            </TableRow>
          )}
          {currentDocs.length > 0 &&
            currentDocs.map((doc, index) => (
              <TableRow
                key={doc.id}
                className="hover:bg-sidebar-accent/75 cursor-pointer"
                onClick={() => {
                  setPreviewDoc(doc);
                  setIsPreviewOpen(true);
                }}
              >
                <TableCell className="text-center">
                  {startIndex + index + 1}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    {getFileIcon(doc.fileType)} {doc.name}
                  </div>
                </TableCell>
                <TableCell>{doc.updatedAt}</TableCell>
                <TableCell>{doc.createdBy}</TableCell>
                <TableCell className="whitespace-normal">
                  {doc.category}
                </TableCell>
                <TableCell>
                  <ButtonGroup>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                    >
                      <a
                        href={`/quan-ly-du-an/du-an/${id}/quan-ly-ho-so-phap-ly/sua-van-ban/${doc.id}`}
                      >
                        <PencilLine />
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedDocId(doc.id);
                        setIsConfirmDeleteOpen(true);
                      }}
                    >
                      <Trash2 />
                    </Button>
                  </ButtonGroup>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>

      {/* pagination */}
      <div className="flex py-6 px-5.5">
        {totalPages > 1 && (
          <PaginationControl
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>

      {/* Delete Project Dialog */}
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
              Bạn có chắc chắn muốn xóa văn bản này không?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="pt-2">
            <DialogClose asChild>
              <Button variant="outline">Hủy</Button>
            </DialogClose>
            <Button
              onClick={() => {
                toast.success("Xóa văn bản thành công!");
                setIsConfirmDeleteOpen(false);
                setSelectedDocId(null);
              }}
            >
              Xóa văn bản
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Document preview Dialog */}
      <DocumentPreviewDialog
        open={isPreviewOpen}
        onOpenChange={(open) => {
          setIsPreviewOpen(open);
          if (!open) setPreviewDoc(null);
        }}
        document={previewDoc}
        editUrl={
          previewDoc
            ? `/quan-ly-du-an/du-an/${id}/quan-ly-ho-so-phap-ly/sua-van-ban/${previewDoc.id}`
            : undefined
        }
      />
    </>
  );
}
