"use client";

import { Icons } from "@/components/icons";
import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/kibo-ui/dropzone";
import {
  TreeProvider,
  TreeView,
  TreeNode,
  TreeNodeTrigger,
  TreeExpander,
  TreeIcon,
  TreeLabel,
  TreeNodeContent,
} from "@/components/kibo-ui/tree";
import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import {
  ChevronDown,
  FileText,
  MoveLeft,
  Search,
  UploadIcon,
  X,
} from "lucide-react";
import { useState, useMemo, useCallback, memo } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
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

// Mock data - replace with actual data from API
const documentGroups = [
  {
    id: "chu-dau-tu",
    name: "CHỦ ĐẦU TƯ",
    children: [
      { id: "phap-ly-ban-qlda", name: "PHAP LY BAN QLDA" },
      { id: "phap-ly-du-an", name: "PHAP LY DU AN" },
      { id: "tu-van-giam-sat", name: "TU VAN GIAM SAT" },
    ],
  },
  {
    id: "victorycons",
    name: "VICTORYCONS",
    children: [
      { id: "ho-so-bch", name: "HO SO BCH" },
      {
        id: "ho-so-tong-cong-ty",
        name: "HO SO TONG CONG TY",
        children: [
          {
            id: "ho-so-cong-ty-a",
            name: "HO SO CONG TY A",
            children: [
              { id: "bo-ho-so", name: "BO HO SO" },
              { id: "ho-so-cong-ty-b", name: "HO SO CONG TY B" },
              { id: "ho-so-cong-ty-c", name: "HO SO CONG TY C" },
              { id: "ho-so-cong-ty-c2", name: "HO SO CONG TY C" },
              { id: "ho-so-cong-ty-d", name: "HO SO CONG TY D" },
              { id: "ho-so-cong-ty-e", name: "HO SO CONG TY E" },
              { id: "ho-so-cong-ty-f", name: "HO SO CONG TY F" },
            ],
          },
        ],
      },
    ],
  },
  { id: "ho-so-khac", name: "HO SO KHAC" },
  { id: "tham-khao-khac", name: "THAM KHAO KHAC" },
];

// Mock uploaded file data
const mockFile = {
  name: "HopDong_LanAnh_2024.pdf",
  size: 2458624, // ~2.4MB
  type: "application/pdf",
};

const filterTreeData = (data: any[], query: string): any[] => {
  if (!query) return data;

  return data.reduce((acc, item) => {
    const matchesSearch = item.name.toLowerCase().includes(query.toLowerCase());
    const filteredChildren = item.children
      ? filterTreeData(item.children, query)
      : [];

    if (matchesSearch || filteredChildren.length > 0) {
      acc.push({
        ...item,
        children:
          filteredChildren.length > 0 ? filteredChildren : item.children,
      });
    }

    return acc;
  }, []);
};

const TreeSelector = memo(
  ({ onSelect }: { onSelect: (id: string, name: string) => void }) => {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredGroups = useMemo(
      () => filterTreeData(documentGroups, searchQuery),
      [searchQuery]
    );

    const renderTreeNodes = useCallback(
      (nodes: any[], level = 0): any => {
        return nodes.map((node, index) => {
          const hasChildren = node.children && node.children.length > 0;
          const isLast = index === nodes.length - 1;
          const isTopLevel = level === 0;

          return (
            <TreeNode
              key={node.id}
              nodeId={node.id}
              level={level}
              isLast={isLast}
            >
              <TreeNodeTrigger
                onClick={() => !hasChildren && onSelect(node.id, node.name)}
              >
                <TreeExpander hasChildren={hasChildren} />
                <TreeIcon hasChildren={true} />
                <TreeLabel
                  className={isTopLevel ? "text-primary font-medium" : ""}
                >
                  {node.name}
                </TreeLabel>
              </TreeNodeTrigger>
              {hasChildren && (
                <TreeNodeContent hasChildren={hasChildren}>
                  {renderTreeNodes(node.children, level + 1)}
                </TreeNodeContent>
              )}
            </TreeNode>
          );
        });
      },
      [onSelect]
    );

    return (
      <div className="flex flex-col gap-3 p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm nhóm văn bản..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            autoComplete="off"
            type="text"
          />
        </div>
        <div className="max-h-[250px] overflow-y-auto border rounded-md">
          {filteredGroups.length === 0 ? (
            <div className="flex items-center justify-center py-8 text-muted-foreground text-sm">
              Không có kết quả
            </div>
          ) : (
            <TreeProvider
              defaultExpandedIds={
                searchQuery
                  ? []
                  : [
                      "chu-dau-tu",
                      "victorycons",
                      "ho-so-tong-cong-ty",
                      "ho-so-cong-ty-a",
                    ]
              }
            >
              <TreeView>{renderTreeNodes(filteredGroups)}</TreeView>
            </TreeProvider>
          )}
        </div>
      </div>
    );
  }
);

TreeSelector.displayName = "TreeSelector";

interface DocEditorProps {
  id: string;
}

export default function DocEditor({ id }: DocEditorProps) {
  const { toggleRightSidebar } = useSidebar();
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<string>("ho-so-bch");
  const [selectedGroupName, setSelectedGroupName] =
    useState<string>("HO SO BCH");
  const [documentName, setDocumentName] = useState<string>("HĐ. LAN ANH");
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();

  const getFileIcon = () => {
    const fileName = mockFile.name.toLowerCase();

    if (fileName.endsWith(".pdf")) {
      return <Icons.pdf className="size-10" />;
    } else if (fileName.endsWith(".doc") || fileName.endsWith(".docx")) {
      return <Icons.file_doc className="size-10" />;
    } else if (fileName.endsWith(".xls") || fileName.endsWith(".xlsx")) {
      return <Icons.file_excel className="size-10" />;
    } else if (fileName.endsWith(".ppt") || fileName.endsWith(".pptx")) {
      return <Icons.file_powerpoint className="size-10" />;
    }

    return <FileText size={20} className="text-primary" />;
  };

  const handleGroupSelect = (groupId: string, groupName: string) => {
    setSelectedGroup(groupId);
    setSelectedGroupName(groupName);
    setOpen(false);
  };

  const handleNewFileUpload = (files: File[]) => {
    if (files.length > 0) {
      setUploadedFile(files[0]);
    }
  };

  return (
    <>
      <SitebarHeader showTrigger={false}>
        <div className="grid grid-cols-1 gap-3 w-full">
          <div className="flex flex-col md:flex-row gap-1 w-full justify-between">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <Button variant="ghost" size="icon" asChild>
                <a href="..">
                  <MoveLeft className="size-5" />
                </a>
              </Button>
              <h1 className="text-xl font-medium line-clamp-1">
                Chỉnh sửa văn bản
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button
                variant="outline"
                className="border-[#0000003B]"
                onClick={() => setIsConfirmDeleteOpen(true)}
              >
                Xóa
              </Button>
              <Button
                onClick={() => toast.success("Lưu chỉnh sửa thành công!")}
              >
                Lưu chỉnh sửa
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
        </div>
      </SitebarHeader>

      {/* form */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-3xl mx-auto">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="doc-name">Tên văn bản</FieldLabel>
              <Input
                id="doc-name"
                placeholder="Tên văn bản"
                className="border-[#0000003B]"
                value={documentName}
                onChange={(e) => setDocumentName(e.target.value)}
              />
            </Field>

            <Field>
              <FieldLabel>
                <span className="text-destructive">*</span> Chọn nơi bạn muốn
                lưu văn bản này
              </FieldLabel>

              {isMobile ? (
                <Drawer open={open} onOpenChange={setOpen}>
                  <DrawerTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-between border-[#0000003B]"
                    >
                      <span
                        className={
                          selectedGroupName ? "" : "text-muted-foreground"
                        }
                      >
                        {selectedGroupName || "Nhóm văn bản"}
                      </span>
                      <ChevronDown className="size-4 opacity-50" />
                    </Button>
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader>
                      <DrawerTitle>Chọn nhóm văn bản</DrawerTitle>
                    </DrawerHeader>
                    <TreeSelector onSelect={handleGroupSelect} />
                  </DrawerContent>
                </Drawer>
              ) : (
                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-between border-[#0000003B]"
                    >
                      <span
                        className={
                          selectedGroupName ? "" : "text-muted-foreground"
                        }
                      >
                        {selectedGroupName || "Nhóm văn bản"}
                      </span>
                      <ChevronDown className="size-4 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-[var(--radix-popover-trigger-width)] p-0"
                    align="start"
                  >
                    <TreeSelector onSelect={handleGroupSelect} />
                  </PopoverContent>
                </Popover>
              )}
            </Field>

            {/* Current File Display */}
            <Field>
              <FieldLabel>File hiện tại</FieldLabel>
              <div className="border border-[#0000003B] rounded-lg p-4 bg-muted/50">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="flex items-center justify-center shrink-0">
                      {getFileIcon()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">
                        {mockFile.name}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {(mockFile.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Field>

            {/* New File Preview (if user uploads a new one) */}
            {uploadedFile && (
              <Field>
                <FieldLabel>File mới (sẽ thay thế file hiện tại)</FieldLabel>
                <div className="border border-[#0000003B] rounded-lg p-4 bg-green-50/50">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="flex items-center justify-center shrink-0">
                        {uploadedFile.name.endsWith(".pdf") ? (
                          <Icons.pdf className="size-10" />
                        ) : uploadedFile.name.match(/\.(doc|docx)$/) ? (
                          <Icons.file_doc className="size-10" />
                        ) : uploadedFile.name.match(/\.(xls|xlsx)$/) ? (
                          <Icons.file_excel className="size-10" />
                        ) : uploadedFile.name.match(/\.(ppt|pptx)$/) ? (
                          <Icons.file_powerpoint className="size-10" />
                        ) : (
                          <FileText size={20} className="text-primary" />
                        )}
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
              <FieldLabel>Tải lên file mới (tùy chọn)</FieldLabel>
              <Dropzone
                onDrop={handleNewFileUpload}
                accept={{
                  // PDF
                  "application/pdf": [".pdf"],
                  // Word
                  "application/msword": [".doc"],
                  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
                    [".docx"],
                  // Excel
                  "application/vnd.ms-excel": [".xls"],
                  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
                    [".xlsx"],
                  // PowerPoint
                  "application/vnd.ms-powerpoint": [".ppt"],
                  "application/vnd.openxmlformats-officedocument.presentationml.presentation":
                    [".pptx"],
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
                      <span className="text-rose-500">
                        chọn file từ thiết bị
                      </span>{" "}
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
