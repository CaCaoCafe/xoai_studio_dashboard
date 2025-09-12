"use client";

import { mock_new_docs } from "@/lib/mock_data/mock_new_docs";
import AiAssistant from "../ai-assistant";
import DocsTable from "../docs-table";
import { useRouter } from "next/navigation";
import PaginationControl from "../../pagination-control";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FilterCollapsible from "./filter-collapsible";

interface TotalDocsProps {
  page: number;
  limit: number;
}

export default function TotalDocs({ page, limit }: TotalDocsProps) {
  const offset = (page - 1) * limit;
  const paginatedDocs = mock_new_docs.slice(offset, offset + limit);
  const router = useRouter();

  return (
    <div className="pr-6 flex gap-6">
      <div className="w-[260px] bg-[#fff4f4] px-2 py-6 flex flex-col gap-2">
        <FilterCollapsible
          title="Tài liệu họp UBND Tỉnh"
          items={[...Array(6).keys()].map((year) => (2025 - year).toString())}
        />

        <FilterCollapsible
          title="Thời gian ban hành"
          items={[...Array(6).keys()].map((year) => (2025 - year).toString())}
        />
    
        <FilterCollapsible
          title="Cơ quan ban hành"
          items={[
            "Sở, ban, ngành",
            "Chính phủ, Bộ, ngành",
            "HĐND tỉnh",
            "UBND tỉnh",
          ]}
        />
      </div>
      <div className="flex-1 py-6">
        <div className="flex flex-col gap-4 py-4">
          <h1 className="text-[22px]">Tổng hợp văn bản Pháp luật</h1>

          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 text-sm bg-[#FBECE6] py-2 px-4 rounded-full w-fit">
              <span>Hiển thị theo thời gian:</span>
              <Select defaultValue="all">
                <SelectTrigger className="[&_svg:not([class*='text-'])]:text-inherit! gap-1 bg-transparent border-none hover:bg-transparent cursor-pointer shadow-none font-medium px-1 py-0! h-min!">
                  <SelectValue placeholder="Tất cả" />
                </SelectTrigger>
                <SelectContent className="w-fit! min-w-0!">
                  <SelectItem value="all">Tất cả</SelectItem>
                  {[...Array(11).keys()].map((year) => {
                    const yearValue = (2025 - year).toString();
                    return (
                      <SelectItem key={yearValue} value={yearValue}>
                        {yearValue}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            <div className="text-sm font-medium">
              Tổng số:{" "}
              <span className="text-[#CC5F33]">
                {mock_new_docs.length.toLocaleString("en-US")}
              </span>{" "}
              văn bản
              {/* <span className="text-[#1D1B2099]">(trong 30 ngày gần nhất)</span> */}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-0 mb-6">
          <DocsTable docs={paginatedDocs} />
        </div>

        <PaginationControl
          currentPage={page}
          totalPages={Math.ceil(mock_new_docs.length / limit)}
          onPageChange={(newPage) => {
            router.push(`/tong-hop-vbpl?page=${newPage}`);
          }}
        />
      </div>
      <div className="hidden lg:block w-[300px] pt-6">
        <AiAssistant />
      </div>
    </div>
  );
}
