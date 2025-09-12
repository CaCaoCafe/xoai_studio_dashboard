"use client";

import { docs_sumary } from ".";

export default function DocsImpact() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <h2 className="text-[22px]">Hiệu lực</h2>
        <p className="text-justify">
          Giúp người xem biết được ngày ban hành, ngày có hiệu lực, ngày hết
          hiệu lực, trạng thái hiệu lực của Văn bản đang xem và những văn bản
          sửa đổi, bổ sung, thay thế... văn bản này, hoặc bị văn bản này sửa
          đổi, bổ sung, thay thế…
        </p>
      </div>

      <div className="bg-[#F2F2F2] p-4 rounded-2xl flex flex-col gap-2">
        <p className="font-semibold">{docs_sumary.title}</p>
        <div className="flex flex-wrap gap-10">
          <p>
            <strong className="text-[#C63900] font-medium">Ban hành: </strong>{" "}
            {docs_sumary.releaseDate}
          </p>
          <p>
            <strong className="text-[#C63900] font-medium">Áp dụng: </strong>{" "}
            {docs_sumary.effectiveDate}
          </p>
          <p>
            <strong className="text-[#C63900] font-medium">Hiệu lực: </strong>{" "}
            {docs_sumary.isValid}
          </p>
          <p>
            <strong className="text-[#C63900] font-medium">Cập nhật: </strong>{" "}
            {docs_sumary.invavlidationDate}
          </p>
        </div>
      </div>
    </div>
  );
}
