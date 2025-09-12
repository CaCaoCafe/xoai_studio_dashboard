"use client";

import { mock_docs_drafts } from "@/lib/mock_data/mock_docs_drafts";
import DraftCard from "./draft-card";
import { Separator } from "@/components/ui/separator";
import PaginationControl from "@/components/pagination-control";
import { useRouter } from "next/navigation";
import AiAssistant from "../ai-assistant";

interface DocsDraftProps {
  page: number;
  limit: number;
}

export default function DocsDraft({ page, limit }: DocsDraftProps) {
  const offset = (page - 1) * limit;
  const paginatedDocs = mock_docs_drafts.slice(offset, offset + limit);
  const router = useRouter();

  return (
    <div className="p-6 flex gap-6">
      <div className="flex-1">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between py-4 border-b">
          <h1 className="text-[22px]">Dự thảo văn bản Quy Phạm Pháp Luật</h1>

          <div className="text-sm font-medium">
            Có tất cả:{" "}
            <span className="text-[#CC5F33]">{mock_docs_drafts.length}</span>{" "}
            văn bản{" "}
            <span className="text-[#1D1B2099]">(trong 30 ngày gần nhất)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-0">
          {paginatedDocs.map((doc, index) => (
            <div key={doc.id}>
              <DraftCard
                id={doc.id}
                title={doc.title}
                updatedAt={doc.updatedAt}
                status={doc.status}
              />
              {index < paginatedDocs.length - 1 && <Separator />}
            </div>
          ))}
        </div>

        <PaginationControl
          currentPage={page}
          totalPages={Math.ceil(mock_docs_drafts.length / limit)}
          onPageChange={(newPage) => {
            router.push(`/du-thao-vbpl?page=${newPage}`);
          }}
        />
      </div>

      <div className="hidden lg:block w-[300px]">
        <AiAssistant />
      </div>
    </div>
  );
}
