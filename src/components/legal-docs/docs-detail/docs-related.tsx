"use client";

import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const related_docs = [
  {
    title:
      "Luật Ban hành văn bản quy phạm pháp luật của Quốc hội, số 64/2025/QH15",
    releaseDate: "03/06/2025",
    effectiveDate: "03/06/2025",
    isValid: "Còn hiệu lực",
    invavlidationDate: "Chưa cập nhật",
  },
  {
    title:
      "Nghị định 42/2025/NĐ-CP của Chính phủ quy định chức năng, nhiệm vụ, quyền hạn và cơ cấu tổ chức của Bộ Y tế",
    releaseDate: "03/06/2025",
    effectiveDate: "03/06/2025",
    isValid: "Còn hiệu lực",
    invavlidationDate: "Chưa cập nhật",
  },
  {
    title:
      "Nghị định 78/2025/NĐ-CP của Chính phủ quy định chi tiết một số điều và biện pháp để tổ chức, hướng dẫn thi hành Luật Ban hành văn bản quy phạm pháp luật",
    releaseDate: "03/06/2025",
    effectiveDate: "03/06/2025",
    isValid: "Còn hiệu lực",
    invavlidationDate: "Chưa cập nhật",
  },
];

export default function DocsRelated() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <h2 className="text-[22px]">Văn bản liên quan</h2>
        <p className="text-justify">
          Tổng hợp toàn bộ các văn bản có liên quan đến Văn bản đang xem, phân
          loại để dễ theo dõi danh mục văn bản theo từng kiểu liên quan đến{" "}
          <strong className="font-medium">Văn bản đang xem</strong>.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {related_docs.map((doc, index) => (
          <div
            className="bg-[#F2F2F2] p-4 rounded-2xl flex items-center justify-between gap-4"
            key={index}
          >
            <div className="flex flex-col gap-2">
              <p className="font-semibold">{doc.title}</p>
              <div className="flex flex-wrap gap-2 md:gap-10">
                <p>
                  <strong className="text-[#C63900] font-medium">
                    Ban hành:{" "}
                  </strong>{" "}
                  {doc.releaseDate}
                </p>
                <p>
                  <strong className="text-[#C63900] font-medium">
                    Áp dụng:{" "}
                  </strong>{" "}
                  {doc.effectiveDate}
                </p>
                <p>
                  <strong className="text-[#C63900] font-medium">
                    Hiệu lực:{" "}
                  </strong>{" "}
                  {doc.isValid}
                </p>
                <p>
                  <strong className="text-[#C63900] font-medium">
                    Cập nhật:{" "}
                  </strong>{" "}
                  {doc.invavlidationDate}
                </p>
              </div>
            </div>

            <Button
              asChild
              size="icon"
              className="bg-transparent hover:bg-[#CC5F33]/25 cursor-pointer shadow-none"
            >
              <Link href={`/van-ban/${index+1}`}>
                <ArrowUpRight color="#CC5F33" className="size-6!" />
              </Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
