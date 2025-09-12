import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CircleAlert } from "lucide-react";

const guide_lines = [
  {
    question: "1. Khai thác khả năng tính toán trong câu trả lời",
    ans: "Ví dụ: Thu nhập của tôi là 30 triệu đồng/tháng. Tôi có 2 người phụ thuộc. Vậy tôi phải đóng thuế thu nhập cá nhân bao nhiêu?",
  },
  {
    question: "2. Trả lời tình huống cụ thể",
    ans: "Ví dụ: Chị S xin đi làm công nhân, nhưng công ty may F chỉ tuyển lao động có bằng cấp ba, mà chị S mới học hết lớp 9. Chị S đã mượn bằng cấp 3 của chị họ để xin đi làm công nhân may ở công ty F và được nhận vào. Một thời gian sau chị bị quản lý phát hiện là khai bằng không đúng. Lúc này chị S có bị đuổi việc không?",
  },
  {
    question: "3. Tìm kiếm thông tin về điều khoản",
    ans: "Ví dụ: Điều 34 Bộ luật lao động quy định gì?",
  },
  {
    question: "4. Hỏi đáp bằng nhiều ngôn ngữ khác nhau",
    ans: "Bạn có thể hỏi đáp bằng nhiều ngôn ngữ khác nhau như tiếng Anh, tiếng Trung, tiếng Pháp, tiếng Nhật, tiếng Hàn,... bằng cách nhập đầu vào bằng thứ tiếng bạn mong muốn, AI pháp luật sẽ trả lời bằng ngôn ngữ tương ứng. Hoặc: khi nội dung trả lời bằng tiếng Việt, bạn hãy nhập lệch “trả lời bằng tiếng Anh giúp tôi”, AI pháp luật sẽ trả lời bằng ngôn ngữ tiếng Anh",
  },
];

export default function ChatGuide() {
  return (
    <Dialog>
      <DialogTrigger className="flex items-center justify-center gap-2 text-xs rounded-full bg-[#006FFF1A] py-2 px-1.5 min-w-[148px] cursor-pointer">
        Hướng dẫn sử dụng
        <CircleAlert size={16} className="text-[#006FFF]" />
      </DialogTrigger>
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        showCloseButton={false}
        className="rounded-2xl min-w-[724px] p-0"
      >
        <DialogHeader className="bg-[#006FFF1A] p-6">
          <DialogTitle>HƯỚNG DẪN KHAI THÁC AI PHÁP LUẬT HIỆU QUẢ</DialogTitle>
          <DialogDescription className="hidden">Hướng dẫn</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 text-base px-6 pb-4">
          <h1>Cách đặt câu hỏi khai thác AI pháp luật hiệu quả:</h1>

          {guide_lines.map((item, index) => (
            <div key={index} className="flex flex-col gap-0.5">
              <p className="font-semibold">{item.question}</p>
              <p>{item.ans}</p>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
