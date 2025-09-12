"use client";

import ChatPanel from "./chat-panel/chat-panel";
import { DocsPanel } from "./docs-panel";
import { NotesPanel } from "./notes-panel/notes-panel";

interface NotebookAIProps {
  notebookId: string;
}

const mock_docs: { title: string; url: string }[] = [
  {
    title: "Hướng dẫn làm thủ tục cấp Căn cước công dân",
    url: "https://example.gov.vn/huong-dan-cap-can-cuoc-cong-dan",
  },
  {
    title: "Quy trình đăng ký kinh doanh cho doanh nghiệp",
    url: "https://example.gov.vn/dang-ky-kinh-doanh-doanh-nghiep",
  },
  {
    title: "Thủ tục cấp giấy phép lao động cho người nước ngoài",
    url: "https://example.gov.vn/giay-phep-lao-dong-nuoc-ngoai",
  },
  {
    title: "Hồ sơ xin cấp hộ chiếu phổ thông",
    url: "https://example.gov.vn/cap-ho-chieu-pho-thong",
  },
  {
    title: "Quy định về thủ tục khai sinh cho trẻ em",
    url: "https://example.gov.vn/thu-tuc-khai-sinh",
  },
  {
    title: "Hướng dẫn đăng ký tạm trú, tạm vắng",
    url: "https://example.gov.vn/dang-ky-tam-tru-tam-vang",
  },
  {
    title: "Thủ tục cấp giấy chứng nhận đủ điều kiện an toàn thực phẩm",
    url: "https://example.gov.vn/chung-nhan-an-toan-thuc-pham",
  },
  {
    title: "Quy trình xin cấp phép xây dựng nhà ở",
    url: "https://example.gov.vn/phep-xay-dung-nha-o",
  },
  {
    title: "Hồ sơ đăng ký kết hôn",
    url: "https://example.gov.vn/dang-ky-ket-hon",
  },
  {
    title: "Thủ tục cấp bằng lái xe các hạng",
    url: "https://example.gov.vn/cap-bang-lai-xe",
  },
  {
    title: "Hướng dẫn nộp thuế thu nhập cá nhân",
    url: "https://example.gov.vn/nop-thue-thu-nhap-ca-nhan",
  },
  {
    title: "Quy định về thủ tục xuất nhập khẩu hàng hóa",
    url: "https://example.gov.vn/xuat-nhap-khau-hang-hoa",
  },
  {
    title: "Thủ tục cấp giấy chứng nhận quyền sử dụng đất",
    url: "https://example.gov.vn/chung-nhan-quyen-su-dung-dat",
  },
  {
    title: "Hồ sơ xin cấp thẻ bảo hiểm y tế",
    url: "https://example.gov.vn/cap-the-bao-hiem-y-te",
  },
  {
    title: "Quy trình đăng ký thành lập hợp tác xã",
    url: "https://example.gov.vn/thanh-lap-hop-tac-xa",
  },
  {
    title: "Thủ tục cấp giấy phép kinh doanh dịch vụ lữ hành",
    url: "https://example.gov.vn/phep-kinh-doanh-lu-hanh",
  },
  {
    title: "Hướng dẫn làm thủ tục chuyển đổi mục đích sử dụng đất",
    url: "https://example.gov.vn/chuyen-doi-muc-dich-su-dung-dat",
  },
  {
    title: "Quy định về thủ tục cấp giấy chứng nhận đầu tư",
    url: "https://example.gov.vn/chung-nhan-dau-tu",
  },
  {
    title: "Thủ tục đăng ký nhãn hiệu hàng hóa",
    url: "https://example.gov.vn/dang-ky-nhan-hieu-hang-hoa",
  },
  {
    title: "Hồ sơ xin cấp giấy phép hoạt động giáo dục",
    url: "https://example.gov.vn/phep-hoat-dong-giao-duc",
  },
];

const mock_notes: {
  title: string;
  content: string;
}[] = [
  {
    title: "Thời hạn thực hiện",
    content:
      "Văn bản có hiệu lực kể từ ngày 01/07/2025 đến hết ngày 31/12/2025.",
  },
  {
    title: "Đối tượng áp dụng",
    content: "Áp dụng cho tất cả các đơn vị trực thuộc Sở Giáo dục và Đào tạo.",
  },
  {
    title: "Yêu cầu phối hợp",
    content:
      "Các phòng, ban liên quan cần chủ động phối hợp triển khai đúng tiến độ.",
  },
  {
    title: "Hình thức báo cáo",
    content:
      "Báo cáo bằng văn bản gửi về Văn phòng Sở trước ngày 15 hàng tháng.",
  },
  {
    title: "Lưu ý đặc biệt",
    content: "Không sử dụng ngân sách ngoài phạm vi đã được phê duyệt.",
  },
  {
    title: "Trách nhiệm cá nhân",
    content:
      "Người đứng đầu đơn vị chịu trách nhiệm trước Giám đốc Sở nếu có sai phạm xảy ra.",
  },
  {
    title: "Bảo mật thông tin",
    content:
      "Tuyệt đối không cung cấp nội dung văn bản cho các bên không liên quan.",
  },
  {
    title: "Tiếp nhận phản hồi",
    content:
      "Mọi ý kiến đóng góp gửi về Phòng Hành chính - Tổng hợp qua email nội bộ.",
  },
  {
    title: "Tài liệu đính kèm",
    content:
      "Danh sách các biểu mẫu kèm theo đã được gửi qua hệ thống văn bản điện tử.",
  },
  {
    title: "Phê duyệt ngân sách",
    content:
      "Kinh phí thực hiện đã được phân bổ theo Quyết định số 432/QĐ-SGDĐT.",
  },
  {
    title: "Chế độ báo cáo đột xuất",
    content:
      "Trường hợp khẩn cấp phải báo cáo ngay trong vòng 24 giờ kể từ thời điểm phát sinh sự việc.",
  },
  {
    title: "Căn cứ pháp lý",
    content:
      "Thực hiện theo Nghị định số 123/2021/NĐ-CP ngày 15/12/2021 của Chính phủ.",
  },
  {
    title: "Thời gian triển khai",
    content: "Bắt đầu triển khai từ tuần thứ hai của tháng 7/2025.",
  },
  {
    title: "Phân công nhiệm vụ",
    content:
      "Phòng Kế hoạch - Tài chính chủ trì, các đơn vị liên quan phối hợp thực hiện.",
  },
  {
    title: "Cảnh báo rủi ro",
    content:
      "Một số nội dung có thể thay đổi nếu có hướng dẫn mới từ cấp trên.",
  },
];

export function NotebookAI({ notebookId }: NotebookAIProps) {
  console.log("NotebookAI component rendered with notebookId:", notebookId);
  return (
    <div className="w-full h-[calc(100vh-64px)] flex flex-row">
      <div className="w-[350px]">
        <DocsPanel docs={mock_docs} />
      </div>

      <div className="flex-1">
        <ChatPanel />
      </div>

      <div className="w-[350px]">
        <NotesPanel notes={mock_notes} />
      </div>
    </div>
  );
}
