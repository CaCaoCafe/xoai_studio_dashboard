"use client";

import { Icons } from "@/components/icons";
import { LeftSidebarToggle } from "@/components/sidebar/sidebar-toggle";
import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";
import { ChevronDown, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

interface ProjectsManagerPageProps {
  id: string;
  page: number;
}

export default function LegalDocsManager({
  id,
  page,
}: ProjectsManagerPageProps) {
  const router = useRouter();
  const { toggleRightSidebar, rightState } = useSidebar();
  const isMobile = useIsMobile();
  return (
    <>
      <SitebarHeader showTrigger={false}>
        <div className="grid grid-cols-1 gap-3 w-full">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2">
                <SidebarTrigger />
            <h1 className="text-xl font-medium line-clamp-1">Quản lý Hồ Sơ Pháp Lý</h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 justify-end">
              <Button
                size={isMobile ? "icon" : "default"}
                // onClick={() => setIsCreateProjectOpen(true)}
              >
                <Plus />
                {!isMobile && "Thêm văn bản mới"}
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
              <Button variant="outline" size="sm">Ngày cập nhật:</Button>
              <Button variant="outline" size="sm" className="text-primary">
                Hôm nay <ChevronDown />
              </Button>
            </ButtonGroup>

            <ButtonGroup>
              <Button variant="outline" size="sm">Người tạo:</Button>
              <Button variant="outline" size="sm" className="text-primary">
                Hoàng Anh <ChevronDown />
              </Button>
            </ButtonGroup>

            <ButtonGroup>
              <Button variant="outline">Nhóm văn bản:</Button>
              <Button variant="outline" className="text-primary">
                Chủ đầu tư <ChevronDown />
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </SitebarHeader>
    </>
  );
}
