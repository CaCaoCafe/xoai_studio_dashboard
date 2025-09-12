"use client";

import { Separator } from "./ui/separator";

export default function SiteFooter() {
  return (
    <footer className="bg-[#531809] w-full py-10 px-6">
      <p className="text-[#FFD24D] font-medium text-base">
        Trợ lý ảo AI - Hỗ trợ cán bộ công chức tỉnh Thanh Hóa
      </p>

      <div className="mt-4 flex flex-col gap-2 text-white text-sm">
        <div className="flex items-center gap-1">
          <span className="font-semibold">Đơn vị chủ quản: </span>
          <p className="text-[#c4b4ad]">Ủy ban nhân dân tỉnh Thanh Hóa </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-0.5 md:gap-4 md:h-5">
          <div className="flex items-center gap-1">
            <span className="font-semibold">Địa chỉ: </span>
            <p className="text-[#c4b4ad]">
              35 Đại lộ Lê Lợi, P. Điện Biên, Thanh Hóa
            </p>
          </div>
          <Separator className="bg-white/30" orientation="vertical" />
          <div className="flex items-center gap-1">
            <span className="font-semibold">Điện thoại: </span>
            <p className="text-[#c4b4ad]">0237.3851.111</p>
          </div>
          <Separator className="bg-white/30" orientation="vertical" />
          <div className="flex items-center gap-1">
            <span className="font-semibold">Fax: </span>
            <p className="text-[#c4b4ad]">0857 613 686</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
