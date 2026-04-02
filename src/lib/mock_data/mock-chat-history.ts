import type { ChatConversationDetail } from "@/lib/data/lich-su-chat";

export const MOCK_CHAT_HISTORY_DETAILS: ChatConversationDetail[] = [
  {
    id: "conv-001",
    ten_khach_hang: "Nguyễn Thu Hà",
    ten_kenh: "Xoài Wedding",
    trang_thai_quan_tam: "quan-tam-cao",
    thoi_diem_tin_nhan_cuoi: "2026-03-31T09:25:00.000Z",
    tom_tat_hoi_thoai: "Khách hỏi concept chụp pre-wedding studio tone Hàn Quốc.",
    tong_so_tin_nhan: 5,
    created_at: "2026-03-30T04:10:00.000Z",
    updated_at: "2026-03-31T09:25:00.000Z",
    conversation_started_at: "2026-03-30T04:10:00.000Z",
    tags: ["pre-wedding", "studio"],
    messages: [
      {
        id: "msg-001-1",
        sender_type: "user",
        sender_name: "Nguyễn Thu Hà",
        content: "Bên mình có gói chụp pre-wedding studio không ạ?",
        created_at: "2026-03-30T04:10:00.000Z",
      },
      {
        id: "msg-001-2",
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Dạ bên em có ạ. Chị muốn concept theo phong cách nào để em tư vấn chi tiết?",
        created_at: "2026-03-30T04:11:00.000Z",
      },
      {
        id: "msg-001-3",
        sender_type: "user",
        sender_name: "Nguyễn Thu Hà",
        content: "Mình thích tone Hàn nhẹ nhàng, makeup tự nhiên.",
        created_at: "2026-03-30T04:12:00.000Z",
      },
      {
        id: "msg-001-4",
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Em đã ghi nhận tone mong muốn, sẽ gửi mẫu concept trong hôm nay.",
        created_at: "2026-03-30T04:15:00.000Z",
      },
      {
        id: "msg-001-5",
        sender_type: "user",
        sender_name: "Nguyễn Thu Hà",
        content: "Ok em gửi giúp chị sớm nhé.",
        created_at: "2026-03-31T09:25:00.000Z",
      },
    ],
  },
  {
    id: "conv-002",
    ten_khach_hang: "Trần Khánh Linh",
    ten_kenh: "Xoài Wedding",
    trang_thai_quan_tam: "dang-tu-van",
    thoi_diem_tin_nhan_cuoi: "2026-03-31T15:01:00.000Z",
    tom_tat_hoi_thoai: "Khách cần báo giá quay chụp ngày cưới tháng 6.",
    tong_so_tin_nhan: 3,
    created_at: "2026-03-31T14:50:00.000Z",
    updated_at: "2026-03-31T15:01:00.000Z",
    conversation_started_at: "2026-03-31T14:50:00.000Z",
    tags: ["wedding-day", "bao-gia"],
    messages: [
      {
        id: "msg-002-1",
        sender_type: "user",
        sender_name: "Trần Khánh Linh",
        content: "Cho mình xin báo giá quay chụp ngày cưới tháng 6 ạ.",
        created_at: "2026-03-31T14:50:00.000Z",
      },
      {
        id: "msg-002-2",
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Dạ chị dự kiến tổ chức ở khu vực nào để bên em gửi gói phù hợp?",
        created_at: "2026-03-31T14:52:00.000Z",
      },
      {
        id: "msg-002-3",
        sender_type: "user",
        sender_name: "Trần Khánh Linh",
        content: "Mình tổ chức ở Quận 7, TP.HCM.",
        created_at: "2026-03-31T15:01:00.000Z",
      },
    ],
  },
  {
    id: "conv-003",
    ten_khach_hang: "Lê Minh Tú",
    ten_kenh: "Xoài Baby",
    trang_thai_quan_tam: "moi",
    thoi_diem_tin_nhan_cuoi: "2026-04-01T02:05:00.000Z",
    tom_tat_hoi_thoai: "Khách hỏi chính sách đặt cọc.",
    tong_so_tin_nhan: 2,
    created_at: "2026-04-01T02:00:00.000Z",
    updated_at: "2026-04-01T02:05:00.000Z",
    conversation_started_at: "2026-04-01T02:00:00.000Z",
    tags: ["policy"],
    messages: [
      {
        id: "msg-003-1",
        sender_type: "user",
        sender_name: "Lê Minh Tú",
        content: "Cho em hỏi mình cọc bao nhiêu phần trăm ạ?",
        created_at: "2026-04-01T02:00:00.000Z",
      },
      {
        id: "msg-003-2",
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Dạ em đã gửi chính sách cọc, anh/chị cần em tư vấn thêm gói phù hợp không ạ?",
        created_at: "2026-04-01T02:05:00.000Z",
      },
    ],
  },
  {
    id: "conv-004",
    ten_khach_hang: "Phạm Anh Thư",
    ten_kenh: "Xoài Wedding",
    trang_thai_quan_tam: "da-chot",
    thoi_diem_tin_nhan_cuoi: "2026-03-28T11:45:00.000Z",
    tom_tat_hoi_thoai: "Đã chốt gói pre-wedding premium và lịch chụp.",
    tong_so_tin_nhan: 3,
    created_at: "2026-03-27T10:20:00.000Z",
    updated_at: "2026-03-28T11:45:00.000Z",
    conversation_started_at: "2026-03-27T10:20:00.000Z",
    tags: ["pre-wedding", "closed-won"],
    messages: [
      {
        id: "msg-004-1",
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Chị xác nhận giúp em lịch chụp ngày 10/04 nhé.",
        created_at: "2026-03-27T10:20:00.000Z",
      },
      {
        id: "msg-004-2",
        sender_type: "user",
        sender_name: "Phạm Anh Thư",
        content: "Mình xác nhận lịch và chốt gói premium nhé em.",
        created_at: "2026-03-28T11:42:00.000Z",
      },
      {
        id: "msg-004-3",
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Em đã ghi nhận, cảm ơn chị. Em gửi hợp đồng trong hôm nay.",
        created_at: "2026-03-28T11:45:00.000Z",
      },
    ],
  },
  {
    id: "conv-005",
    ten_khach_hang: "Hoàng Gia Bảo",
    ten_kenh: "Xoài Wedding",
    trang_thai_quan_tam: "khong-quan-tam",
    thoi_diem_tin_nhan_cuoi: "2026-03-29T07:10:00.000Z",
    tom_tat_hoi_thoai: "Khách tạm dừng vì chưa có lịch cưới cụ thể.",
    tong_so_tin_nhan: 3,
    created_at: "2026-03-29T06:40:00.000Z",
    updated_at: "2026-03-29T07:10:00.000Z",
    conversation_started_at: "2026-03-29T06:40:00.000Z",
    tags: ["follow-up-later"],
    messages: [
      {
        id: "msg-005-1",
        sender_type: "user",
        sender_name: "Hoàng Gia Bảo",
        content: "Bên mình có gói quay ngày cưới nào hợp lý không ạ?",
        created_at: "2026-03-29T06:40:00.000Z",
      },
      {
        id: "msg-005-2",
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Dạ bên em có nhiều gói. Anh cho em xin ngày cưới dự kiến để em tư vấn chính xác nhé.",
        created_at: "2026-03-29T06:45:00.000Z",
      },
      {
        id: "msg-005-3",
        sender_type: "user",
        sender_name: "Hoàng Gia Bảo",
        content: "Mình chưa chốt lịch, để sau nha.",
        created_at: "2026-03-29T07:10:00.000Z",
      },
    ],
  },
  {
    id: "conv-006",
    ten_khach_hang: "Đỗ Thảo My",
    ten_kenh: "Xoài Wedding",
    trang_thai_quan_tam: "dang-tu-van",
    thoi_diem_tin_nhan_cuoi: "2026-04-01T08:00:00.000Z",
    tom_tat_hoi_thoai: "Khách hỏi về trang trí cổng hoa và phụ kiện lễ cưới.",
    tong_so_tin_nhan: 4,
    created_at: "2026-04-01T07:35:00.000Z",
    updated_at: "2026-04-01T08:00:00.000Z",
    conversation_started_at: "2026-04-01T07:35:00.000Z",
    tags: ["decor"],
    messages: [
      {
        id: "msg-006-1",
        sender_type: "user",
        sender_name: "Đỗ Thảo My",
        content: "Cổng hoa bên mình có sẵn hay thuê ngoài ạ?",
        created_at: "2026-04-01T07:35:00.000Z",
      },
      {
        id: "msg-006-2",
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Dạ bên em có team setup riêng và cũng có option theo yêu cầu ạ.",
        created_at: "2026-04-01T07:37:00.000Z",
      },
      {
        id: "msg-006-3",
        sender_type: "user",
        sender_name: "Đỗ Thảo My",
        content: "Vậy mình muốn xem mẫu trước được không?",
        created_at: "2026-04-01T07:54:00.000Z",
      },
      {
        id: "msg-006-4",
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Em sẽ gửi chị album mẫu decor ngay trong khung chat này ạ.",
        created_at: "2026-04-01T08:00:00.000Z",
      },
    ],
  },
  {
    id: "conv-007",
    ten_khach_hang: "Vũ Nhật Quang",
    ten_kenh: "Xoài Wedding",
    trang_thai_quan_tam: "moi",
    thoi_diem_tin_nhan_cuoi: "2026-04-02T03:16:00.000Z",
    tom_tat_hoi_thoai: "Khách mới hỏi lịch trống cuối tuần.",
    tong_so_tin_nhan: 2,
    created_at: "2026-04-02T03:10:00.000Z",
    updated_at: "2026-04-02T03:16:00.000Z",
    conversation_started_at: "2026-04-02T03:10:00.000Z",
    tags: ["availability"],
    messages: [
      {
        id: "msg-007-1",
        sender_type: "user",
        sender_name: "Vũ Nhật Quang",
        content: "Cuối tuần này bên mình còn lịch chụp ngoại cảnh không?",
        created_at: "2026-04-02T03:10:00.000Z",
      },
      {
        id: "msg-007-2",
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Dạ em đã kiểm tra và hiện còn một số khung giờ chiều thứ bảy ạ.",
        created_at: "2026-04-02T03:16:00.000Z",
      },
    ],
  },
  {
    id: "conv-008",
    ten_khach_hang: "Bùi Ngọc Ánh",
    ten_kenh: "Xoài Wedding",
    trang_thai_quan_tam: "quan-tam-cao",
    thoi_diem_tin_nhan_cuoi: "2026-04-02T05:40:00.000Z",
    tom_tat_hoi_thoai: "Đang hỏi kỹ điều khoản hợp đồng và lịch thanh toán.",
    tong_so_tin_nhan: 4,
    created_at: "2026-04-02T05:00:00.000Z",
    updated_at: "2026-04-02T05:40:00.000Z",
    conversation_started_at: "2026-04-02T05:00:00.000Z",
    tags: ["contract", "payment"],
    messages: [
      {
        id: "msg-008-1",
        sender_type: "user",
        sender_name: "Bùi Ngọc Ánh",
        content: "Cho mình xem điều khoản đổi lịch nếu trời mưa với ạ.",
        created_at: "2026-04-02T05:00:00.000Z",
      },
      {
        id: "msg-008-2",
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Dạ em gửi chị điều khoản đổi lịch trong hợp đồng mẫu ngay nhé.",
        created_at: "2026-04-02T05:12:00.000Z",
      },
      {
        id: "msg-008-3",
        sender_type: "user",
        sender_name: "Bùi Ngọc Ánh",
        content: "Mình muốn chia thanh toán 2 đợt được không?",
        created_at: "2026-04-02T05:31:00.000Z",
      },
      {
        id: "msg-008-4",
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Dạ được ạ, bên em có hỗ trợ thanh toán theo 2 mốc.",
        created_at: "2026-04-02T05:40:00.000Z",
      },
    ],
  },
];

const EXTRA_CUSTOMER_NAMES = [
  "Trịnh Hoài Nam",
  "Lý Ngọc Nhi",
  "Đặng Thanh Vy",
  "Ngô Minh Khang",
  "Võ Diệu Linh",
  "Mai Khánh An",
  "Phan Thu Trang",
  "Huỳnh Phúc Thịnh",
  "Đoàn Mỹ Duyên",
  "Tạ Gia Huy",
  "Bạch Yến Nhi",
  "Đinh Nhật Hào",
  "La Quỳnh Anh",
  "Lâm Quốc Bảo",
  "Cao Thục Nghi",
];

const EXTRA_CHANNELS = ["Xoài Wedding", "Xoài Baby"] as const;
const EXTRA_STATUSES: ChatConversationDetail["trang_thai_quan_tam"][] = [
  "moi",
  "dang-tu-van",
  "quan-tam-cao",
  "da-chot",
  "khong-quan-tam",
];

const pad2 = (value: number) => String(value).padStart(2, "0");
const pad3 = (value: number) => String(value).padStart(3, "0");

for (let i = 0; i < EXTRA_CUSTOMER_NAMES.length; i++) {
  const conversationNo = i + 9; // 009 -> 023
  const day = 2 + Math.floor(i / 2);
  const hour = 8 + (i % 5);
  const minute = 10 + (i % 6) * 8;
  const nextMinute = minute + 5;

  const createdAt = `2026-04-${pad2(day)}T${pad2(hour)}:${pad2(minute)}:00.000Z`;
  const updatedAt = `2026-04-${pad2(day)}T${pad2(hour)}:${pad2(nextMinute)}:00.000Z`;

  const customerName = EXTRA_CUSTOMER_NAMES[i];
  const status = EXTRA_STATUSES[i % EXTRA_STATUSES.length];
  const channel = EXTRA_CHANNELS[i % EXTRA_CHANNELS.length];
  const convId = `conv-${pad3(conversationNo)}`;
  const msgPrefix = `msg-${pad3(conversationNo)}`;

  MOCK_CHAT_HISTORY_DETAILS.push({
    id: convId,
    ten_khach_hang: customerName,
    ten_kenh: channel,
    trang_thai_quan_tam: status,
    thoi_diem_tin_nhan_cuoi: updatedAt,
    tom_tat_hoi_thoai: `Khách cần tư vấn gói dịch vụ phù hợp cho nhu cầu ${conversationNo}.`,
    tong_so_tin_nhan: 2,
    created_at: createdAt,
    updated_at: updatedAt,
    conversation_started_at: createdAt,
    tags: ["generated-mock", status],
    messages: [
      {
        id: `${msgPrefix}-1`,
        sender_type: "user",
        sender_name: customerName,
        content: `Mình cần tư vấn thêm về dịch vụ số ${conversationNo}.`,
        created_at: createdAt,
      },
      {
        id: `${msgPrefix}-2`,
        sender_type: "system",
        sender_name: "Xoài Studio Assistant",
        content: "Dạ em đã tiếp nhận, em sẽ gửi tư vấn chi tiết ngay trong cuộc trò chuyện này ạ.",
        created_at: updatedAt,
      },
    ],
  });
}
