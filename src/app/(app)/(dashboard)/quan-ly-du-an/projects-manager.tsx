"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import PaginationControl from "@/components/pagination-control";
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
import { ChevronDown, Loader2, PencilLine, Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import useSWR from "swr";
import { getAllUsers, NguoiDung } from "@/lib/data/nguoi-dung";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-message";
import { useSidebar } from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";
import { Icons } from "@/components/icons";
import { ButtonGroup } from "@/components/ui/button-group";

interface ProjectsManagerPageProps {
  page: number;
}

export default function ProjectsManagerPage({
  page,
}: ProjectsManagerPageProps) {
  const PAGE_SIZE = 10;
  const router = useRouter();
  const { toggleRightSidebar, rightState } = useSidebar();
  const isMobile = useIsMobile();

  const [currentPage, setCurrentPage] = useState(page);

  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false);
  const [isEditProjectOpen, setIsEditProjectOpen] = useState(false);
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);

  const { data, error, isLoading, mutate } = useSWR(
    ["nguoi-dung", currentPage, PAGE_SIZE],
    ([, page, size]) => getAllUsers(page, size),
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  const totalItems = data?.total ?? 0;
  const size = data?.size ?? PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(totalItems / size));
  const startIndex = (currentPage - 1) * size;

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    router.push(`/quan-ly-du-an?trang=${newPage}`);
  };

  // Validation schema for create agency
  const createProjectSchema = z.object({
    ten_du_an: z
      .string()
      .min(1, "Vui lòng nhập tên dự án")
      .max(100, "Tên dự án tối đa 100 ký tự")
      .transform((s) => s.trim()),
  });

  type CreateProjectValues = z.infer<typeof createProjectSchema>;

  const projectForm = useForm<CreateProjectValues>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: { ten_du_an: "" },
  });
  const [creatingProject, setCreatingProject] = useState(false);

  const editProjectForm = useForm<CreateProjectValues>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: { ten_du_an: "" },
  });
  const [editingProject, setEditingProject] = useState(false);

  const handleCreateProject = async (values: CreateProjectValues) => {
    setCreatingProject(true);
    try {
      const payload = {
        ten_du_an: values.ten_du_an.trim(),
      };

      toast.success("Tạo dự án thành công");

      setIsCreateProjectOpen(false);
      projectForm.reset();
    } catch (err: any) {
      console.log(err);
      const message = getErrorMessage(
        err.response.data.detail || "Có lỗi xảy ra, vui lòng thử lại."
      );
      toast.error(message);
    } finally {
      setCreatingProject(false);
    }
  };

  const handleEditProject = async (values: CreateProjectValues) => {
    setEditingProject(true);
    try {
      const payload = {
        ten_du_an: values.ten_du_an.trim(),
      };

      toast.success("Chỉnh sửa dự án thành công");
    } catch (err: any) {
      console.log(err);
      const message = getErrorMessage(
        err.response.data.detail || "Có lỗi xảy ra, vui lòng thử lại."
      );
      toast.error(message);
    } finally {
      setEditingProject(false);
    }
  };
  //TODO: làm xem chi tiết văn bản

  return (
    <>
      <SitebarHeader showTrigger={false}>
        <div className="grid grid-cols-1 gap-1 w-full">
          <div className="flex w-full items-center justify-between">
            <h1 className="text-xl font-medium">Quản lý dự án</h1>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button
                size={isMobile ? "icon" : "default"}
                onClick={() => setIsCreateProjectOpen(true)}
              >
                <Plus />
                {!isMobile && "Thêm dự án mới"}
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
              <Button variant="outline">Ngày cập nhật:</Button>
              <Button variant="outline" className="text-primary">
                Hôm nay <ChevronDown />
              </Button>
            </ButtonGroup>

            <ButtonGroup>
              <Button variant="outline">Người tạo:</Button>
              <Button variant="outline" className="text-primary">
                Hoàng Anh <ChevronDown />
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </SitebarHeader>

      <Table className="h-full">
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[60px] text-center">STT</TableHead>
            <TableHead>Tên dự án</TableHead>
            <TableHead>Cập nhật lần cuối</TableHead>
            <TableHead>Người tạo</TableHead>
            <TableHead>Hành động</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 7 }, (_, idx) => (
            <TableRow
              key={idx}
              className="hover:bg-sidebar-accent/75"
              onClick={() => {
                router.push(`/quan-ly-du-an/du-an/p001/quan-ly-ho-so-phap-ly`);
              }}
            >
              <TableCell className="text-center">{idx + 1}</TableCell>
              <TableCell>P001. Lan_Anh-TD HCM</TableCell>
              <TableCell>15:40 15/10/2025</TableCell>
              <TableCell>hoanganh@gmail.com</TableCell>
              <TableCell>
                <ButtonGroup>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsEditProjectOpen(true);
                    }}
                  >
                    <PencilLine />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="text-destructive"
                    onClick={(e) => {
                      e.stopPropagation();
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
      {/* Create Project Dialog */}
      <Dialog
        open={isCreateProjectOpen}
        onOpenChange={(open) => {
          setIsCreateProjectOpen(open);
          if (!open) projectForm.reset();
        }}
      >
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Thêm dự án mới
            </DialogTitle>
            <DialogDescription className="hidden">
              Nhập thông tin để tạo mới dự án trong hệ thống.
            </DialogDescription>
          </DialogHeader>

          <Form {...projectForm}>
            <form
              onSubmit={projectForm.handleSubmit(handleCreateProject)}
              className="space-y-6"
            >
              <FormField
                control={projectForm.control}
                name="ten_du_an"
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormControl>
                      <Input
                        placeholder="Tên dự án"
                        className="h-14 rounded"
                        disabled={creatingProject}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter className="pt-2">
                <Button type="submit" disabled={creatingProject}>
                  {creatingProject && <Loader2 className="animate-spin" />}
                  {creatingProject ? "Đang xử lý..." : "Thêm mới"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Edit Project Dialog */}
      <Dialog
        open={isEditProjectOpen}
        onOpenChange={(open) => {
          setIsEditProjectOpen(open);
          if (!open) editProjectForm.reset();
        }}
      >
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Chỉnh sửa dự án
            </DialogTitle>
            <DialogDescription className="hidden">
              Nhập thông tin để tạo mới dự án trong hệ thống.
            </DialogDescription>
          </DialogHeader>

          <Form {...editProjectForm}>
            <form
              onSubmit={editProjectForm.handleSubmit(handleEditProject)}
              className="space-y-6"
            >
              <FormField
                control={editProjectForm.control}
                name="ten_du_an"
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormControl>
                      <Input
                        placeholder="Tên dự án"
                        className="h-14 rounded"
                        disabled={editingProject}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter className="pt-2">
                <Button type="submit" disabled={editingProject}>
                  {editingProject && <Loader2 className="animate-spin" />}
                  {editingProject ? "Đang xử lý..." : "Lưu chỉnh sửa"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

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
              Bạn có chắc chắn muốn xóa dự án này không?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="pt-2">
            <DialogClose asChild>
              <Button variant="outline">Hủy</Button>
            </DialogClose>
            <Button
              onClick={() => {
                toast.success("Xóa dự án thành công!");
                setIsConfirmDeleteOpen(false);
              }}
            >
              Xóa dự án
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
