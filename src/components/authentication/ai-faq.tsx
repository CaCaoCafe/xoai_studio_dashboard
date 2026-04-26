"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqList = [
  {
    question:
      "Trợ lý ảo AI có thể hiểu và xử lý văn bản chính xác đến mức nào?",
    answer:
      "Trợ lý ảo AI liên tục được huấn luyện để đọc hiểu và trích xuất thông tin từ văn bản một cách chính xác nhất. Tuy nhiên, với những tài liệu phức tạp hoặc chuyên ngành sâu, người dùng vẫn nên kiểm chứng lại thông tin quan trọng.",
  },
  {
    question: "AI hỗ trợ người dùng xử lý tài liệu như thế nào?",
    answer: [
      "Tiết kiệm thời gian tìm kiếm và phân loại tài liệu.",
      "Trả lời câu hỏi trực tiếp từ nội dung văn bản.",
      "Tóm tắt, trích dẫn, so sánh tài liệu nhanh chóng.",
      "Hỗ trợ làm việc nhóm, chia sẻ và phân quyền tài liệu.",
    ],
  },
  {
    question: "Những giới hạn khi AI xử lý văn bản là gì?",
    answer: [
      "Không thể trả lời chính xác nếu văn bản nguồn bị thiếu, mơ hồ hoặc không đầy đủ.",
      "Chưa thể thay thế việc đọc, đánh giá và ra quyết định của con người.",
      "Độ hiệu quả phụ thuộc chất lượng tài liệu được tải lên.",
    ],
  },
  {
    question: "Trợ lý ảo có thể xử lý văn bản bằng nhiều ngôn ngữ không?",
    answer:
      "Hiện tại trợ lý AI ưu tiên hoạt động tốt với tiếng Việt và tiếng Anh. Khả năng xử lý các ngôn ngữ khác sẽ được mở rộng theo lộ trình phát triển.",
  },
  {
    question: "Trợ lý ảo AI có thể xử lý văn bản chính xác không?",
    answer:
      "Có. Hệ thống sẽ được cập nhật thuật toán, bổ sung tính năng và cải thiện độ chính xác liên tục dựa trên dữ liệu thực tế và phản hồi từ người dùng.",
  },
];

export default function Faq() {
  return (
    <div className="w-full py-10">
      <p className="text-3xl font-medium">Các câu hỏi thường gặp</p>

      <Accordion type="multiple" className="w-full">
        {faqList.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-lg font-normal py-6 hover:no-underline">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-base text-[#1D1B2099] dark:text-muted-foreground">
              {Array.isArray(item.answer) ? (
                <ul className="list-disc pl-5">
                  {item.answer.map((ans, i) => (
                    <li key={i}>{ans}</li>
                  ))}
                </ul>
              ) : (
                item.answer
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
