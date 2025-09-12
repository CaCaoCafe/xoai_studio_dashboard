"use client";

import { Check, Home, SquareCheckBig } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import Image from "next/image";
import AI_Image from "#/images/AI-image.jpg";
import Faq from "./ai-faq";

const AI_attributes = [
  "Trợ lý ảo AI đang giải đáp các vấn đề pháp lý cơ bản ở 26 lĩnh vực, với mục tiêu trở thành một Trợ lý pháp lý, hiện đã huấn luyện chuyên sâu trong lĩnh vực Thuế.",
  "Chất lượng giải đáp từ Trợ lý ảo AI đang tiếp tục được huấn luyện hàng ngày, sẽ ngày một hoàn thiện.",
  "Câu trả lời luôn có căn cứ pháp lý, liên kết đến điều, khoản của văn bản gốc, dễ xác thực, đối chiếu.",
  "Cấu trúc trả lời tương tự chuyên gia pháp lý giải đáp, giao tiếp tự nhiên.",
  "Xử lý tốt tình huống có tính toán công thức.",
  "Hỗ trợ đa ngôn ngữ, hoạt động 24/7.",
];

export default function AIInfo() {
  return (
    <div className="bg-[#F9F5F4] px-16 py-6 w-full h-full">
      <Button
        asChild
        variant="secondary"
        className="text-[#CC5F33] bg-[#f7e5de] hover:bg-[#CC5F33] hover:text-white rounded-full px-6! py-2.5!"
      >
        <Link href="/">
          <Home />
          Quay lại trang chủ
        </Link>
      </Button>

      <div className="mt-6 flex flex-col gap-6">
        <h1 className="text-4xl">Trợ lý ảo AI</h1>
        <div className="flex gap-2">
          <SquareCheckBig size={24} className="shrink-0" />
          <p className="text-[22px] leading-7">
            Trợ lý ảo AI đang giải đáp các vấn đề pháp lý cơ bản ở 26 lĩnh vực,
            với mục tiêu trở thành một Trợ lý pháp lý, hiện đã huấn luyện chuyên
            sâu trong lĩnh vực Thuế.
          </p>
        </div>

        <div className="flex gap-2">
          <SquareCheckBig size={24} className="shrink-0" />
          <p className="text-[22px] leading-7">
            Chất lượng giải đáp từ Trợ lý ảo AI đang tiếp tục được huấn luyện
            hàng ngày, sẽ ngày một hoàn thiện.
          </p>
        </div>

        <p className="text-base">
          <span className="text-[#CC5F33]">
            (*) Trợ lý ảo AI phiên bản 1.0.0
          </span>{" "}
          hiện đang hỗ trợ giải đáp ở 26 lĩnh vực: Thuế, Lao động, An toàn lao
          động, Bảo hiểm xã hội, Bảo hiểm thất nghiệp, Đầu tư, Thương mại, Doanh
          nghiệp, Kế toán, Sở hữu trí tuệ, Đất đai - Nhà ở, Hôn nhân Gia đình,
          Dân sự, Hình sự, Bảo vệ môi trường, Phòng cháy chữa cháy, Tư pháp, Đấu
          thầu, Xây dựng, Tài chính ngân hàng, Bảo hiểm y tế, Kinh doanh Bất
          động sản, Hóa chất, Khoa học - Công nghệ, Chứng khoán, Xuất nhập
          khẩu...
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        <h1 className="text-4xl">Đặc điểm nổi bật của Trợ lý ảo AI</h1>
        {AI_attributes.map((attribute, index) => (
          <div className="flex gap-2" key={index}>
            <Check size={24} className="shrink-0" />
            <p className="text-[22px] leading-7">{attribute}</p>
          </div>
        ))}
      </div>

      <Image src={AI_Image} alt="AI Image" className="mt-6" />

      <div className="mt-6">
        <Faq />
      </div>
    </div>
  );
}
