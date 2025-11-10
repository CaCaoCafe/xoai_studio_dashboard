"use client";

import { Check, Home, SquareCheckBig } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import Image from "next/image";
import AI_Image from "#/images/banner-lien-he.png";
import Faq from "./ai-faq";

const AI_attributes = [
  "<strong>Quản lý tài liệu tập trung:</strong> cho phép thêm, chỉnh sửa, xoá hoặc di chuyển tài liệu trong kho lưu trữ nội bộ theo quy trình chuẩn.",
  "<strong>Phân quyền truy cập theo vai trò:</strong> kiểm soát quyền xem, cập nhật hoặc xoá tài liệu dựa trên cấp độ người dùng hoặc bộ phận.",
  "<strong>Tra cứu và hỏi-đáp thông minh:</strong> tìm kiếm tài liệu theo từ khóa, ngữ cảnh hoặc câu hỏi trực tiếp, áp dụng cho toàn bộ dữ liệu nội bộ.",
  "<strong>Tối ưu thời gian xử lý thông tin:</strong> giảm thiểu việc đọc tài liệu thủ công, tăng tốc độ khai thác và đối chiếu dữ liệu.",
  "<strong>Tự động tóm tắt và trích xuất nội dung trọng yếu</strong> từ văn bản dài, hợp đồng, quy chuẩn kỹ thuật hoặc hồ sơ dự án.",
];

export default function AIInfo() {
  return (
    <div className="bg-[#F5F5F5] dark:bg-muted px-16 py-6 w-full h-full font-medium">
      {/* <Button
        asChild
        variant="secondary"
        className="text-primary bg-[#F9D5D3] hover:bg-[#F9D5D3] hover:text-primary px-6! py-2.5!"
      >
        <Link href="/">
          <Home />
          Quay lại trang chủ
        </Link>
      </Button> */}

      <div className="mt-6 flex flex-col gap-6">
        <h1 className="text-3xl">
          Giải pháp AI hỗ trợ quản lý & tra cứu tài liệu nội bộ
        </h1>
        <div className="flex gap-2">
          <SquareCheckBig className="shrink-0 size-5 mt-1 text-primary" />
          <p className="text-lg leading-7">
            <strong>Trợ lý ảo AI VictoryCons</strong> là trợ lý ảo được phát
            triển theo yêu cầu riêng của Công Ty Cổ Phần VictoryCons, phục vụ
            quản lý - tra cứu - khai thác toàn bộ tài liệu nội bộ trên nền tảng
            lưu trữ đám mây (Onedrive) của doanh nghiệp. Giải pháp tập trung vào
            tính bảo mật, chính xác và phù hợp với quy trình xây dựng, D&B và
            MEP.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        <h1 className="text-3xl">Lợi ích triển khai đối với VictoryCons</h1>
        {AI_attributes.map((attribute, index) => (
          <div className="flex gap-2" key={index}>
            <Check className="shrink-0 size-5 mt-1 text-primary" />
            <p className="text-lg" dangerouslySetInnerHTML={{ __html: attribute }} />
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-6">
        <h1 className="text-3xl">Về VictoryCons</h1>
        <p className="text-lg leading-7">
          <strong>VictoryCons</strong> là đơn vị tiên phong trong Dịch vụ Phát
          Triển Dự Án tại Việt Nam: Tư vấn đầu tư bất động sản, Tổng thầu Thiết
          kế & Thi công (D&B), Nhà thầu xây dựng, Tổng thầu xây dựng và Tổng
          thầu cơ điện (MEP). Với hơn 14 năm kinh nghiệm (từ 2011), VictoryCons
          đã tham gia nhiều công trình quy mô như Regal Group, Gem SkyWorld,
          Gold Hill, Eco Xuân, Opal Boulevard, Opal Garden… Doanh nghiệp được
          ghi nhận với các danh hiệu: Top 10 Nhà thầu Thiết kế - Thi công tốt
          nhất Việt Nam 2025, Top 10 Thương hiệu Xuất sắc nhất Việt Nam 2024,
          FAST500 2022. Đội ngũ kỹ sư/kiến trúc sư áp dụng tiêu chuẩn ISO, PMI,
          BIM, hướng tới các giá trị Uy tín - Minh bạch - Hiệu quả.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        <h1 className="text-3xl">Liên hệ VictoryCons</h1>
        <div className="grid grid-cols-1 gap-4">
          <p>
            <strong>Trụ sở chính:</strong> Số 21, Đường số 39, Khu phố 1, Phường
            An Khánh, TP. Hồ Chí Minh
          </p>

          <p>
            <strong>Email:</strong> info@victorycons.com.vn
          </p>

          <p>
            <strong>Hotline:</strong> 0283.840.5555
          </p>

          <p>
            <strong>Bảo hành, bảo trì: </strong> 0283.840.6666
          </p>

          <p>
            <strong>Kinh doanh:</strong> 098.488.5581
          </p>
        </div>
      </div>

      <Image src={AI_Image} alt="AI Image" className="mt-6" />

      <div className="mt-6">
        <Faq />
      </div>
    </div>
  );
}
