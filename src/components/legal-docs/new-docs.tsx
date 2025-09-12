"use client";

import { mock_new_docs } from "@/lib/mock_data/mock_new_docs";
import AiAssistant from "./ai-assistant";
import DocsTable from "./docs-table";
import { useRouter } from "next/navigation";
import PaginationControl from "../pagination-control";

interface NewDocsProps {
  page: number;
  limit: number;
}

export default function NewDocs({ page, limit }: NewDocsProps) {
  const offset = (page - 1) * limit;
  const paginatedDocs = mock_new_docs.slice(offset, offset + limit);
  const router = useRouter();

  return (
    <div className="p-6 flex gap-6">
      <div className="flex-1">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between py-4">
          <h1 className="text-[22px]">Văn bản mới</h1>

          <div className="text-sm font-medium">
            Có tất cả:{" "}
            <span className="text-[#CC5F33]">
              {mock_new_docs.length.toLocaleString("en-US")}
            </span>{" "}
            văn bản
            {/* <span className="text-[#1D1B2099]">(trong 30 ngày gần nhất)</span> */}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-0 mb-6">
          <DocsTable docs={paginatedDocs} />
        </div>

        <PaginationControl
          currentPage={page}
          totalPages={Math.ceil(mock_new_docs.length / limit)}
          onPageChange={(newPage) => {
            router.push(`/van-ban-moi?page=${newPage}`);
          }}
        />
      </div>

      <div className="hidden lg:block w-[300px]">
        <AiAssistant />
      </div>
    </div>
  );
}
