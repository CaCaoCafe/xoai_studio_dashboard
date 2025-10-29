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

interface ProjectsManagerPageProps {
  id: string;
  page: number;
}

export interface LegalDocument {
  id: string;
  name: string;
  fileType: "powerpoint" | "img" | "doc" | "pdf" | "excel";
  updatedAt: string;
  createdBy: string;
  category: string;
}

// Mock data
export const MOCK_LEGAL_DOCS: LegalDocument[] = [
  {
    id: "doc-001",
    name: "HĐ LAN ANH",
    fileType: "powerpoint",
    updatedAt: "15:40 15/10/2025",
    createdBy: "Hoàng Anh",
    category: "CHU DAU TU > PHAP LY BAN QLDA",
  },
  {
    id: "doc-002",
    name: "Ban chup_HĐ",
    fileType: "img",
    updatedAt: "15:40 15/10/2025",
    createdBy: "Hoàng Anh",
    category: "CHU DAU TU > ... > QUAN LY DA > THU MUC B",
  },
  {
    id: "doc-003",
    name: "HO_SO_SAO_LUU",
    fileType: "doc",
    updatedAt: "15:40 15/10/2025",
    createdBy: "Hoàng Anh",
    category: "CHU DAU TU > ... > QUAN LY DA > THU MUC B",
  },
  {
    id: "doc-004",
    name: "HĐ MAU",
    fileType: "pdf",
    updatedAt: "15:40 15/10/2025",
    createdBy: "Hoàng Anh",
    category: "CHU DAU TU > ... > QUAN LY DA > THU MUC B",
  },
  {
    id: "doc-005",
    name: "Báo cáo tài chính Q3",
    fileType: "excel",
    updatedAt: "10:20 14/10/2025",
    createdBy: "Minh Tuấn",
    category: "CHU DAU TU > TAI CHINH",
  },
  {
    id: "doc-006",
    name: "Giấy phép xây dựng",
    fileType: "pdf",
    updatedAt: "09:15 13/10/2025",
    createdBy: "Thu Hà",
    category: "CHU DAU TU > PHAP LY BAN QLDA > GIAY PHEP",
  },
  {
    id: "doc-007",
    name: "Biên bản họp dự án",
    fileType: "doc",
    updatedAt: "16:30 12/10/2025",
    createdBy: "Văn Nam",
    category: "CHU DAU TU > QUAN LY DA > BIEN BAN",
  },
  {
    id: "doc-008",
    name: "Bản vẽ thiết kế",
    fileType: "pdf",
    updatedAt: "14:45 11/10/2025",
    createdBy: "Hoàng Anh",
    category: "CHU DAU TU > THIET KE",
  },
  {
    id: "doc-009",
    name: "Hợp đồng thi công",
    fileType: "doc",
    updatedAt: "11:00 10/10/2025",
    createdBy: "Minh Tuấn",
    category: "CHU DAU TU > HOP DONG",
  },
  {
    id: "doc-010",
    name: "Dự toán chi phí",
    fileType: "excel",
    updatedAt: "08:30 09/10/2025",
    createdBy: "Thu Hà",
    category: "CHU DAU TU > TAI CHINH > DU TOAN",
  },
  {
    id: "doc-011",
    name: "Giấy chứng nhận quyền sử dụng đất",
    fileType: "pdf",
    updatedAt: "13:20 08/10/2025",
    createdBy: "Văn Nam",
    category: "CHU DAU TU > PHAP LY BAN QLDA > QUYEN SU DUNG DAT",
  },
  {
    id: "doc-012",
    name: "Báo cáo tiến độ tháng 9",
    fileType: "powerpoint",
    updatedAt: "17:00 07/10/2025",
    createdBy: "Hoàng Anh",
    category: "CHU DAU TU > QUAN LY DA > BAO CAO",
  },
  {
    id: "doc-013",
    name: "Quyết định phê duyệt",
    fileType: "pdf",
    updatedAt: "10:45 06/10/2025",
    createdBy: "Minh Tuấn",
    category: "CHU DAU TU > PHAP LY BAN QLDA",
  },
  {
    id: "doc-014",
    name: "Hình ảnh khảo sát",
    fileType: "img",
    updatedAt: "15:15 05/10/2025",
    createdBy: "Thu Hà",
    category: "CHU DAU TU > KHAO SAT",
  },
  {
    id: "doc-015",
    name: "Thuyết minh dự án",
    fileType: "doc",
    updatedAt: "09:00 04/10/2025",
    createdBy: "Văn Nam",
    category: "CHU DAU TU > QUAN LY DA",
  },
];

const ITEMS_PER_PAGE = 10;

export default function LegalDocsManager({
  id,
  page,
}: ProjectsManagerPageProps) {
  const router = useRouter();
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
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
        <TableHeader className="bg-[#f5f5f5]">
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
              <TableRow key={doc.id} className="hover:bg-sidebar-accent/75">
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
      {totalPages > 1 && (
        <div className="flex py-6 px-5.5">
          <PaginationControl
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}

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
    </>
  );
}
