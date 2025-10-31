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
    <div className="bg-[#F9F5F4] dark:bg-muted px-16 py-6 w-full h-full font-medium">
      <Button
        asChild
        variant="secondary"
        className="text-primary bg-[#F9D5D3] hover:bg-[#F9D5D3] hover:text-primary px-6! py-2.5!"
      >
        <Link href="/">
          <Home />
          Quay lại trang chủ
        </Link>
      </Button>

      <div className="mt-6 flex flex-col gap-6">
        <h1 className="text-3xl">Trợ lý ảo AI</h1>
        <div className="flex gap-2">
          <SquareCheckBig className="shrink-0 size-5 mt-1" />
          <p className="text-lg leading-7">
            Trợ lý ảo AI đang giải đáp các vấn đề pháp lý cơ bản ở 26 lĩnh vực,
            với mục tiêu trở thành một Trợ lý pháp lý, hiện đã huấn luyện chuyên
            sâu trong lĩnh vực Thuế.
          </p>
        </div>

        <div className="flex gap-2">
          <SquareCheckBig className="shrink-0 size-5 mt-1" />
          <p className="text-lg leading-7">
            Chất lượng giải đáp từ Trợ lý ảo AI đang tiếp tục được huấn luyện
            hàng ngày, sẽ ngày một hoàn thiện.
          </p>
        </div>

        <p className="text-base">
          <span className="text-primary">(*) Trợ lý ảo AI phiên bản 1.0.0</span>{" "}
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
        <h1 className="text-3xl">Đặc điểm nổi bật của Trợ lý ảo AI</h1>
        {AI_attributes.map((attribute, index) => (
          <div className="flex gap-2" key={index}>
            <Check className="shrink-0 size-5 mt-1" />
            <p className="text-lg">{attribute}</p>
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
