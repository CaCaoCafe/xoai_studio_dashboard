"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Trang1 from "#/documents/page-0001.jpg";
import Trang2 from "#/documents/page-0002.jpg";
import Trang3 from "#/documents/page-0003.jpg";
import Trang4 from "#/documents/page-0004.jpg";
import Trang5 from "#/documents/page-0005.jpg";
import Trang6 from "#/documents/page-0006.jpg";
import Trang7 from "#/documents/page-0007.jpg";
import Trang8 from "#/documents/page-0008.jpg";
import Image from "next/image";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { ArrowDownToLine } from "lucide-react";
import Link from "next/link";
import DocumentSummary from "./docs-summary";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import DocsImpact from "./docs-impact";
import DocsRelated from "./docs-related";
import DocsOriginal from "./docs-original";

interface DocsDetailProps {
  id: string;
}

const tabs_list = [
  {
    value: "content",
    label: "Nội dung",
  },
  {
    value: "summary",
    label: "Tóm tắt",
  },
  {
    value: "original",
    label: "Văn bản gốc",
  },
  {
    value: "impact",
    label: "Hiệu lực",
  },
  {
    value: "related",
    label: "Văn bản liên quan",
  },
  {
    value: "download",
    label: "Tải về",
  },
];

export const docs_sumary = {
  title:
    "Quyết định 1834/QĐ-BYT của Bộ Y tế ban hành Kế hoạch xây dựng Luật an toàn thực phẩm sửa đổi",
  identificationNumber: "1834/QĐ-BYT",
  agency: "Bộ Y tế",
  type: "Quyết định",
  releaseDate: "03/06/2025",
  effectiveDate: "03/06/2025",
  field: "Thực phẩm - Dược phẩm",
  gazetteNumber: "Đang cập nhật",
  gazetteDate: "Đang cập nhật",
  signatory: "Đỗ Xuân Tuyên",
  invavlidationDate: "Đang cập nhật",
  isValid: "Còn hiệu lực",
  summary:
    "Quyết định 1834/QĐ-BYT do Bộ Y tế ban hành nhằm triển khai Kế hoạch soạn thảo dự án Luật An toàn thực phẩm sửa đổi theo chỉ đạo của Chính phủ. Kế hoạch đặt mục tiêu xây dựng hồ sơ dự án Luật đúng quy định, chất lượng và kịp thời trình Quốc hội tại kỳ họp tháng 10/2025. Nội dung kế hoạch bao gồm: thành lập Tổ soạn thảo và Tổ biên tập; xây dựng và hoàn thiện dự thảo luật, tờ trình, bản so sánh với luật hiện hành; tổ chức lấy ý kiến góp ý từ các cơ quan, tổ chức, chuyên gia và người dân; gửi Bộ Tư pháp thẩm định; trình Chính phủ, Ủy ban Thường vụ Quốc hội và Quốc hội xem xét, thông qua. Cục An toàn thực phẩm chủ trì thực hiện kế hoạch với sự phối hợp của các đơn vị liên quan, đảm bảo tiến độ, chất lượng và sử dụng ngân sách đúng quy định.",
  url: "/documents/1834-QD-BYT.pdf",
};

export default function DocsDetail({ id }: DocsDetailProps) {
  console.log("DocsDetail component rendered with id:", id);
  return (
    <div className="w-full lg:w-[1000px] mx-auto justify-center items-center py-12 px-8 lg:px-0 self-center">
      <h1 className="text-[#C63900] text-[28px] leading-9 font-medium text-center mb-6">
        Quyết định 1834/QĐ-BYT của Bộ Y tế ban hành Kế hoạch xây dựng Luật an
        toàn thực phẩm sửa đổi
      </h1>
      <Tabs defaultValue="content" className="w-full">
        <ScrollArea className="w-full flex items-center justify-center">
          <TabsList className="h-auto p-0 rounded-full bg-[#F7F7F7]">
            {tabs_list.map((tab) => (
              <TabsTrigger
                value={tab.value}
                key={tab.value}
                className="min-w-0 lg:min-w-[164px] py-3 px-6 text-base font-normal rounded-full data-[state=active]:shadow-none data-[state=active]:bg-[#FFD3C2]"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <ScrollBar orientation="horizontal" className="-bottom-2.5!" />
        </ScrollArea>

        <TabsContent value="content" className="w-full justify-items-center">
          <div className="w-full flex flex-col items-center justify-center space-y-6">
            {[
              Trang1,
              Trang2,
              Trang3,
              Trang4,
              Trang5,
              Trang6,
              Trang7,
              Trang8,
            ].map((page, index) => (
              <Image
                key={index}
                src={page}
                alt={`Trang ${index + 1}`}
                className="w-full h-full object-cover rounded-none"
                priority
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="summary" className="w-full justify-items-center">
          <div className="mt-8 w-full">
            <DocumentSummary data={docs_sumary} />
          </div>
        </TabsContent>

        <TabsContent value="original" className="w-full justify-items-center">
          <div className="mt-8 w-full h-[600px]">
            <DocsOriginal fileUrl={docs_sumary.url} />
          </div>
        </TabsContent>

        <TabsContent value="impact" className="w-full justify-items-center">
          <div className="mt-8 w-full">
            <DocsImpact />
          </div>
        </TabsContent>

        <TabsContent value="related" className="w-full justify-items-center">
          <div className="mt-8 w-full">
            <DocsRelated />
          </div>
        </TabsContent>

        <TabsContent value="download" className="w-full justify-items-center">
          <div className="mt-8 w-full">
            <div className="flex flex-col gap-4">
              <h2 className="text-[22px]">Tải văn bản</h2>
              <Button
                asChild
                className="whitespace-normal cursor-pointer rounded-full p-4! min-h-[56px] border border-[#5C555E5C] text-[#276FFF] font-normal text-base justify-between bg-transparent hover:bg-transparent hover:underline"
              >
                <Link
                  href={docs_sumary.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="flex items-center gap-2">
                    <Icons.pdf className="size-6!" />
                    <span className="line-clamp-1">{docs_sumary.title}</span>
                  </div>
                  <ArrowDownToLine className="size-6! text-[#C63900]" />
                </Link>
              </Button>

              <p>
                * Lưu ý: Để đọc được văn bản tải trên hệ thống, bạn cần cài phần
                mềm đọc file DOC, DOCX và phần mềm đọc file PDF.
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
