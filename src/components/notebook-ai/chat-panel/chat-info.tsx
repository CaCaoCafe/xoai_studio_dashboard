"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldAlert } from "lucide-react";

export default function ChatInfo() {
  return (
    <Accordion type="single" collapsible defaultValue="info">
      <AccordionItem value="info" className="border-none">
        <AccordionTrigger
          showIcon={false}
          className="hover:no-underline text-[22px] font-normal"
        >
          Trợ lý ảo AI - Hỗ trợ Cán bộ, công chức tỉnh Thanh Hoá
        </AccordionTrigger>
        <AccordionContent className="text-base font-normal">
          <p>
            Chào mừng bạn đến với Trợ lý ảo AI! Rất vui được hỗ trợ bạn trong
            việc giải đáp các thắc mắc về Pháp luật. Với AI pháp luật phiên bản
            1.0.0 hiện đang hỗ trợ giải đáp ở các lĩnh vực:
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            <ul className="list-disc pl-5 mt-4">
              <li>Thuế</li>
              <li>Lao Động</li>
              <li>An toàn lao động</li>
              <li>Bảo hiểm xã hội</li>
              <li>Bảo hiểm thất nghiệp</li>
              <li>Đầu tư</li>
              <li>Thương mại</li>
              <li>Doanh nghiệp</li>
              <li>Kế toán</li>
              <li>Sở hữu trí tuệ</li>
              <li>Đất đai - Nhà ở</li>
              <li>Hôn nhân Gia đình</li>
              <li>Dân sự</li>
              <li>Hình sự</li>
            </ul>

            <ul className="list-disc pl-5 mt-4">
              <li>Bảo vệ môi trường</li>
              <li>Phòng cháy chữa cháy</li>
              <li>Tư pháp</li>
              <li>Đấu thầu</li>
              <li>Xây dựng</li>
              <li>Tài chính ngân hàng</li>
              <li>Bảo hiểm y tế</li>
              <li>Kinh doanh Bất động sản</li>
              <li>Hóa chất</li>
              <li>Khoa học - Công nghệ</li>
              <li>Chứng khoán</li>
              <li>Xuất nhập khẩu</li>
              <li>Giao thông đường bộ</li>
            </ul>
          </div>

          <p className="mt-4">
            Vui lòng đặt câu hỏi trong các lĩnh vực trên để nhận được sự hỗ trợ
            tốt nhất. AI pháp luật luôn sẵn sàng đồng hành cùng bạn trong mọi
            vấn đề pháp lý.
          </p>

          <Alert className="mt-4 bg-[#F7F7F7] border-none">
            <ShieldAlert color="#FFC209" className="size-6!" />
            <AlertTitle className="hidden">Heads up!</AlertTitle>
            <AlertDescription className="text-base font-normal text-black">
              Trợ lý ảo AI hiện đang được triển khai từng bước và từng lĩnh vực.
              Mục tiêu của AI pháp luật là hoàn thiện hệ thống để cung cấp Trợ
              lý Luật toàn diện cho mọi lĩnh vực trong tương lai gần. Thông tin
              từ Trợ lý ảo AI có tính chất tham khảo, không thay thế tư vấn pháp
              lý chính thức từ luật sư, chuyên gia hoặc cơ quan có thẩm quyền.
            </AlertDescription>
          </Alert>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
