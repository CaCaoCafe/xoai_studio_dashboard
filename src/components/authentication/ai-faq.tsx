"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqList = [
  {
    question: "Lời khuyên từ Trợ lý ảo AI có đáng tin cậy không?",
    answer:
      "Trợ lý ảo AI vẫn đang trong giai đoạn phát triển và không ngừng cải tiến để ngày một hoàn thiện hơn. Do đó, độ tin cậy của nó cũng sẽ tăng dần theo thời gian. Người dùng hãy cân nhắc việc kiểm tra những thông tin quan trọng do chatbot AI tạo ra.",
  },
  {
    question: "Lợi ích của việc sử dụng Trợ lý ảo AI là gì?",
    answer:
      "Trợ lý ảo AI giúp tiết kiệm thời gian, nâng cao hiệu quả công việc, hỗ trợ tự động hóa các nhiệm vụ lặp đi lặp lại và cải thiện trải nghiệm khách hàng.",
  },
  {
    question: "Những hạn chế của Trợ lý ảo AI là gì?",
    answer:
      "Trợ lý ảo AI có thể gặp khó khăn trong việc hiểu các tình huống phức tạp hoặc ngữ cảnh đặc biệt, đôi khi cần sự can thiệp của con người để xử lý hiệu quả.",
  },
  {
    question: "Trợ lý ảo AI có hỗ trợ ngôn ngữ tiếng Anh không?",
    answer: "Có, Trợ lý ảo AI hỗ trợ đa ngôn ngữ, bao gồm cả tiếng Anh.",
  },
  {
    question: "Trợ lý ảo AI có cải thiện sau khi triển khai không?",
    answer:
      "Có, Trợ lý ảo AI liên tục học hỏi từ các tương tác thực tế, giúp hệ thống ngày càng thông minh và hiệu quả hơn theo thời gian.",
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
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
