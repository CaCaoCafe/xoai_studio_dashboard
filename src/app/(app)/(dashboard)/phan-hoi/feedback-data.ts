import { User } from "../quan-ly-nguoi-dung/users-manager";

export type Feedback = {
  id: string;
  user: Pick<User, "ten" | "phong_ban" | "co_quan" | "chuc_vu">;
  createdAt: string;
  content: string;
};

export const feedbacks: Feedback[] = [
  {
    id: "16a5fc73-1144-4103-a36c-95f4a9a3af04",
    user: {
      ten: "Nguyễn Văn Hùng",
      phong_ban: "Văn phòng UBND",
      co_quan: "UBND tỉnh Thanh Hóa",
      chuc_vu: "Chánh văn phòng",
    },
    createdAt: "2025-02-20T01:24:12Z",
    content:
      "Trợ lý ảo trả lời nhanh và dễ hiểu, giúp tôi tra cứu quy trình bổ nhiệm cán bộ thuận tiện hơn. Tuy nhiên, một số văn bản mới của tỉnh chưa được cập nhật nên thông tin còn thiếu chính xác. Tôi đề xuất bổ sung đường link dẫn đến văn bản gốc để thuận tiện kiểm chứng.",
  },
  {
    id: "707111d0-6dbc-4d29-a221-d7fe71b4cf0c",
    user: {
      ten: "Lê Thị Mai",
      phong_ban: "Phòng Nội vụ",
      co_quan: "UBND tỉnh Thanh Hóa",
      chuc_vu: "Chuyên viên",
    },
    createdAt: "2025-03-02T20:01:03Z",
    content:
      "Trợ lý ảo trả lời nhanh và dễ hiểu, giúp tôi tra cứu quy trình bổ nhiệm cán bộ thuận tiện hơn. Tuy nhiên, một số văn bản mới chưa có.",
  },
  {
    id: "c672f8c5-8d99-41a7-8f0f-1a28ec000a47",
    user: {
      ten: "Trần Quang Dũng",
      phong_ban: "Phòng Tư pháp",
      co_quan: "UBND huyện Hoằng Hóa",
      chuc_vu: "Phó Trưởng phòng",
    },
    createdAt: "2025-02-13T23:04:20Z",
    content:
      "Cần cải thiện khả năng hiểu câu hỏi khi người dân dùng phương ngữ địa phương.",
  },
  {
    id: "f1aa9547-da43-485d-97fe-b30105aa2ad9",
    user: {
      ten: "Phạm Thị Hạnh",
      phong_ban: "Phòng Giáo dục & Đào tạo",
      co_quan: "UBND huyện Thọ Xuân",
      chuc_vu: "Chuyên viên",
    },
    createdAt: "2025-03-13T13:06:17Z",
    content: "Trợ lý ảo hỗ trợ tra cứu chính sách giáo dục khá hiệu quả.",
  },
  {
    id: "9ee3b60e-4ee8-4b6a-bc40-4cb88faa7dfc",
    user: {
      ten: "Vũ Mạnh Cường",
      phong_ban: "Sở Tài nguyên & Môi trường",
      co_quan: "UBND tỉnh Thanh Hóa",
      chuc_vu: "Cán bộ",
    },
    createdAt: "2025-02-22T18:30:14Z",
    content: "Cần bổ sung thêm biểu mẫu đất đai, hiện chưa đầy đủ.",
  },
  {
    id: "6882b923-936b-46c2-980e-c7024e44ab32",
    user: {
      ten: "Đào Thị Thu Trang",
      phong_ban: "Phòng Lao động – TBXH",
      co_quan: "UBND huyện Quảng Xương",
      chuc_vu: "Chuyên viên",
    },
    createdAt: "2025-02-15T10:40:27Z",
    content:
      "Giải thích về trợ cấp xã hội chi tiết, dễ hướng dẫn cho người dân.",
  },
  {
    id: "08981329-3c8c-467d-bea2-32502364e17c",
    user: {
      ten: "Hoàng Văn Phúc",
      phong_ban: "Phòng Kinh tế",
      co_quan: "UBND thị xã Bỉm Sơn",
      chuc_vu: "Cán bộ",
    },
    createdAt: "2025-03-13T05:00:36Z",
    content: "Cần cập nhật thêm thông tin về thủ tục đăng ký kinh doanh.",
  },
  {
    id: "3a98e126-0612-41b5-9348-e3ca4194bcd0",
    user: {
      ten: "Lê Thị Hồng",
      phong_ban: "Phòng Y tế",
      co_quan: "UBND huyện Triệu Sơn",
      chuc_vu: "Chuyên viên",
    },
    createdAt: "2025-02-21T03:51:27Z",
    content:
      "Nội dung đúng nhưng nên gợi ý thêm các bước tiếp theo cho người dân.",
  },
  {
    id: "7831a3f4-4d88-4ee1-ad57-f7d83fd5a5b7",
    user: {
      ten: "Nguyễn Văn Tài",
      phong_ban: "Văn phòng HĐND",
      co_quan: "UBND tỉnh Thanh Hóa",
      chuc_vu: "Thư ký",
    },
    createdAt: "2025-02-13T07:46:39Z",
    content:
      "Thông tin chính xác, đề nghị bổ sung tính năng tải file nghị quyết liên quan.",
  },
  {
    id: "71c03dcd-eb18-4e3b-a76b-51019488e947",
    user: {
      ten: "Bùi Thị Lan",
      phong_ban: "Sở Tài chính",
      co_quan: "UBND tỉnh Thanh Hóa",
      chuc_vu: "Chuyên viên",
    },
    createdAt: "2025-03-08T03:59:11Z",
    content: "Cần cải thiện tốc độ phản hồi vào giờ cao điểm, đôi khi bị chậm.",
  },
  {
    id: "82a65a36-fa49-429b-9919-2eb5758368f2",
    user: {
      ten: "Đinh Văn Hải",
      phong_ban: "Sở Giao thông",
      co_quan: "UBND huyện Triệu Sơn",
      chuc_vu: "Phó Trưởng phòng",
    },
    createdAt: "2025-02-19T03:48:39Z",
    content:
      "Thông tin về đất đai cần được cập nhật thường xuyên hơn để tránh gây khó khăn cho người sử dụng.",
  },
  {
    id: "535dee78-2673-4af8-ba04-3511d2daaf91",
    user: {
      ten: "Phạm Văn Long",
      phong_ban: "Phòng Tài chính - Kế hoạch",
      co_quan: "UBND huyện Triệu Sơn",
      chuc_vu: "Phó Trưởng phòng",
    },
    createdAt: "2025-02-07T05:47:29Z",
    content:
      "Nên có phần hỏi đáp nhanh cho thủ tục phổ biến, tiết kiệm thời gian cho cán bộ.",
  },
  {
    id: "69a6bbf8-11f7-4e5c-b3b2-7b14d8b17493",
    user: {
      ten: "Trần Thị Hoa",
      phong_ban: "Sở Khoa học & Công nghệ",
      co_quan: "UBND huyện Quảng Xương",
      chuc_vu: "Phó Trưởng phòng",
    },
    createdAt: "2025-03-09T21:03:44Z",
    content:
      "Thông tin về đất đai cần được cập nhật thường xuyên hơn để tránh gây khó khăn cho người sử dụng.",
  },
  {
    id: "8b9054e2-320e-483d-95b1-b05a720e00f3",
    user: {
      ten: "Nguyễn Văn Bình",
      phong_ban: "Sở Khoa học & Công nghệ",
      co_quan: "UBND huyện Thọ Xuân",
      chuc_vu: "Phó Trưởng phòng",
    },
    createdAt: "2025-02-24T20:15:07Z",
    content:
      "Thông tin về đất đai cần được cập nhật thường xuyên hơn để tránh gây khó khăn cho người sử dụng.",
  },
  {
    id: "0a4a08a8-5e30-4f1b-95ef-d4fea8d61792",
    user: {
      ten: "Trần Thị Hoa",
      phong_ban: "Phòng Kinh tế",
      co_quan: "UBND huyện Thọ Xuân",
      chuc_vu: "Cán bộ",
    },
    createdAt: "2025-03-01T19:40:01Z",
    content:
      "Thông tin về đất đai cần được cập nhật thường xuyên hơn để tránh gây khó khăn cho người sử dụng.",
  },
  {
    id: "95043877-7b9f-4144-9958-5aa0af45d62f",
    user: {
      ten: "Nguyễn Văn Bình",
      phong_ban: "Phòng Nội vụ",
      co_quan: "UBND thị xã Bỉm Sơn",
      chuc_vu: "Cán bộ",
    },
    createdAt: "2025-03-09T04:20:49Z",
    content:
      "Đề xuất bổ sung thêm dữ liệu về lĩnh vực nông nghiệp và hỗ trợ tra cứu theo từng loại cây trồng.",
  },
  {
    id: "0ba43f64-8652-43a3-8e98-71e3664c5b55",
    user: {
      ten: "Phạm Văn Long",
      phong_ban: "Sở Giao thông",
      co_quan: "UBND tỉnh Thanh Hóa",
      chuc_vu: "Phó Trưởng phòng",
    },
    createdAt: "2025-02-21T08:39:05Z",
    content:
      "Thông tin về đất đai cần được cập nhật thường xuyên hơn để tránh gây khó khăn cho người sử dụng.",
  },
  {
    id: "41d59795-b1a3-45bb-8469-d4270ee5f06f",
    user: {
      ten: "Vũ Văn Nam",
      phong_ban: "Phòng Văn hóa",
      co_quan: "UBND huyện Triệu Sơn",
      chuc_vu: "Trưởng phòng",
    },
    createdAt: "2025-03-13T10:38:49Z",
    content:
      "Nên có phần hỏi đáp nhanh cho thủ tục phổ biến, tiết kiệm thời gian cho cán bộ.",
  },
  {
    id: "bc573f98-f7a3-473f-a6a0-8d6dcb56ab61",
    user: {
      ten: "Phạm Văn Long",
      phong_ban: "Phòng Tài chính - Kế hoạch",
      co_quan: "UBND huyện Quảng Xương",
      chuc_vu: "Thư ký",
    },
    createdAt: "2025-03-08T06:40:49Z",
    content:
      "Nội dung chính xác, dễ hiểu, đặc biệt hữu ích cho người dân vùng sâu vùng xa.",
  },
  {
    id: "bb0234e9-22b7-470d-96c2-6fcfa69afd52",
    user: {
      ten: "Phạm Văn Long",
      phong_ban: "Sở Giao thông",
      co_quan: "UBND huyện Thọ Xuân",
      chuc_vu: "Phó Trưởng phòng",
    },
    createdAt: "2025-03-04T08:21:50Z",
    content:
      "Dữ liệu về doanh nghiệp còn thiếu sót, cần bổ sung danh sách mới thành lập và đã giải thể.",
  },
  {
    id: "9ee39635-899d-4be8-b245-e1c306c6ee33",
    user: {
      ten: "Hoàng Thị Thu",
      phong_ban: "Phòng Kinh tế",
      co_quan: "UBND thị xã Bỉm Sơn",
      chuc_vu: "Cán bộ",
    },
    createdAt: "2025-02-17T00:51:06Z",
    content:
      "Nội dung chính xác, dễ hiểu, đặc biệt hữu ích cho người dân vùng sâu vùng xa.",
  },
  {
    id: "2df2ee13-7711-4530-be66-3e5496407f27",
    user: {
      ten: "Hoàng Thị Thu",
      phong_ban: "Phòng Kinh tế",
      co_quan: "UBND huyện Quảng Xương",
      chuc_vu: "Cán bộ",
    },
    createdAt: "2025-02-09T00:35:03Z",
    content:
      "Đề xuất bổ sung thêm dữ liệu về lĩnh vực nông nghiệp và hỗ trợ tra cứu theo từng loại cây trồng.",
  },
  {
    id: "2f3ee586-48a3-4f31-9676-3431da2a493c",
    user: {
      ten: "Trần Thị Hoa",
      phong_ban: "Phòng Văn hóa",
      co_quan: "UBND huyện Thọ Xuân",
      chuc_vu: "Chuyên viên",
    },
    createdAt: "2025-03-15T00:24:24Z",
    content:
      "Cần cải thiện giao diện để thân thiện hơn với người cao tuổi và người khiếm thị.",
  },
  {
    id: "51e7e122-9efd-4b0c-a13e-3e80762829b1",
    user: {
      ten: "Nguyễn Văn Bình",
      phong_ban: "Phòng Nội vụ",
      co_quan: "UBND huyện Thọ Xuân",
      chuc_vu: "Trưởng phòng",
    },
    createdAt: "2025-03-09T18:28:00Z",
    content:
      "Nội dung chính xác, dễ hiểu, đặc biệt hữu ích cho người dân vùng sâu vùng xa.",
  },
  {
    id: "c5d9d26a-c270-436b-8a23-fe1c173c6acc",
    user: {
      ten: "Lê Thị Xuân",
      phong_ban: "Sở Giao thông",
      co_quan: "UBND huyện Thọ Xuân",
      chuc_vu: "Phó Trưởng phòng",
    },
    createdAt: "2025-03-12T20:47:00Z",
    content:
      "Đề xuất bổ sung thêm dữ liệu về lĩnh vực nông nghiệp và hỗ trợ tra cứu theo từng loại cây trồng.",
  },
  {
    id: "079af08d-cb89-45f2-98bf-599a4b0f8cc0",
    user: {
      ten: "Hoàng Thị Thu",
      phong_ban: "Phòng Kinh tế",
      co_quan: "UBND huyện Triệu Sơn",
      chuc_vu: "Phó Trưởng phòng",
    },
    createdAt: "2025-03-12T21:52:09Z",
    content:
      "Cần thêm hướng dẫn chi tiết hơn cho người dân để tránh nhầm lẫn khi làm thủ tục.",
  },
  {
    id: "a4506cce-562b-4449-bedd-e2bfe56e6b87",
    user: {
      ten: "Lê Thị Xuân",
      phong_ban: "Văn phòng UBND",
      co_quan: "UBND huyện Triệu Sơn",
      chuc_vu: "Trưởng phòng",
    },
    createdAt: "2025-03-15T04:34:09Z",
    content:
      "Dữ liệu về doanh nghiệp còn thiếu sót, cần bổ sung danh sách mới thành lập và đã giải thể.",
  },
  {
    id: "e4e35fcd-411b-4ee4-8693-263084dc6c6f",
    user: {
      ten: "Bùi Văn Khánh",
      phong_ban: "Phòng Nội vụ",
      co_quan: "UBND huyện Triệu Sơn",
      chuc_vu: "Chuyên viên",
    },
    createdAt: "2025-02-22T17:51:39Z",
    content:
      "Cần cải thiện giao diện để thân thiện hơn với người cao tuổi và người khiếm thị.",
  },
  {
    id: "447767d6-2af0-4a20-a3cb-5004ee579622",
    user: {
      ten: "Nguyễn Văn Bình",
      phong_ban: "Phòng Nội vụ",
      co_quan: "UBND huyện Triệu Sơn",
      chuc_vu: "Thư ký",
    },
    createdAt: "2025-02-28T02:18:42Z",
    content:
      "Đề xuất bổ sung thêm dữ liệu về lĩnh vực nông nghiệp và hỗ trợ tra cứu theo từng loại cây trồng.",
  },
  {
    id: "95cb546c-ab9c-4e5d-a3bf-270b7c9dd2fd",
    user: {
      ten: "Đinh Văn Hải",
      phong_ban: "Phòng Kinh tế",
      co_quan: "UBND tỉnh Thanh Hóa",
      chuc_vu: "Cán bộ",
    },
    createdAt: "2025-03-10T11:17:43Z",
    content:
      "Trợ lý hoạt động tốt nhưng đôi khi trả lời chậm vào giờ cao điểm, cần tối ưu hơn.",
  },
  {
    id: "5b1222c5-71e0-420d-98e5-d5fff9afb365",
    user: {
      ten: "Đinh Văn Hải",
      phong_ban: "Phòng Kinh tế",
      co_quan: "UBND huyện Quảng Xương",
      chuc_vu: "Trưởng phòng",
    },
    createdAt: "2025-03-06T09:17:59Z",
    content:
      "Dữ liệu về doanh nghiệp còn thiếu sót, cần bổ sung danh sách mới thành lập và đã giải thể.",
  },
  {
    id: "0e5ecedb-cfa7-43e2-8a7f-fcb1c41d04a7",
    user: {
      ten: "Hoàng Thị Thu",
      phong_ban: "Văn phòng UBND",
      co_quan: "UBND huyện Thọ Xuân",
      chuc_vu: "Chuyên viên",
    },
    createdAt: "2025-02-13T20:55:49Z",
    content:
      "Thông tin về đất đai cần được cập nhật thường xuyên hơn để tránh gây khó khăn cho người sử dụng.",
  },
  {
    id: "6db616aa-0d80-458a-a4b6-67e6bd17b317",
    user: {
      ten: "Đinh Văn Hải",
      phong_ban: "Phòng Kinh tế",
      co_quan: "UBND huyện Thọ Xuân",
      chuc_vu: "Trưởng phòng",
    },
    createdAt: "2025-03-06T22:30:43Z",
    content:
      "Dữ liệu về doanh nghiệp còn thiếu sót, cần bổ sung danh sách mới thành lập và đã giải thể.",
  },
  {
    id: "868f3b95-7431-4648-9e0a-9503c268b3ea",
    user: {
      ten: "Lê Thị Xuân",
      phong_ban: "Phòng Nội vụ",
      co_quan: "UBND huyện Triệu Sơn",
      chuc_vu: "Thư ký",
    },
    createdAt: "2025-02-15T23:49:03Z",
    content:
      "Trợ lý hoạt động tốt nhưng đôi khi trả lời chậm vào giờ cao điểm, cần tối ưu hơn.",
  },
  {
    id: "7dfdf28e-386f-4870-afe4-ccaa7c2cc503",
    user: {
      ten: "Nguyễn Văn Bình",
      phong_ban: "Văn phòng UBND",
      co_quan: "UBND huyện Triệu Sơn",
      chuc_vu: "Phó Trưởng phòng",
    },
    createdAt: "2025-02-23T02:44:13Z",
    content:
      "Đề xuất bổ sung thêm dữ liệu về lĩnh vực nông nghiệp và hỗ trợ tra cứu theo từng loại cây trồng.",
  },
  {
    id: "39c118bc-8538-4610-9d9d-4256c8112ec2",
    user: {
      ten: "Trần Thị Hoa",
      phong_ban: "Sở Khoa học & Công nghệ",
      co_quan: "UBND huyện Thọ Xuân",
      chuc_vu: "Trưởng phòng",
    },
    createdAt: "2025-02-22T09:01:06Z",
    content:
      "Dữ liệu về doanh nghiệp còn thiếu sót, cần bổ sung danh sách mới thành lập và đã giải thể.",
  },
  {
    id: "1dec4a3a-27ba-4e5b-b3db-665a077140ea",
    user: {
      ten: "Đinh Văn Hải",
      phong_ban: "Sở Giao thông",
      co_quan: "UBND thị xã Bỉm Sơn",
      chuc_vu: "Thư ký",
    },
    createdAt: "2025-02-25T21:37:39Z",
    content:
      "Trợ lý hoạt động tốt nhưng đôi khi trả lời chậm vào giờ cao điểm, cần tối ưu hơn.",
  },
  {
    id: "e3243de0-8e57-4f7b-b8d7-2ff8870cb1c3",
    user: {
      ten: "Phạm Văn Long",
      phong_ban: "Văn phòng UBND",
      co_quan: "UBND tỉnh Thanh Hóa",
      chuc_vu: "Chuyên viên",
    },
    createdAt: "2025-02-12T20:57:21Z",
    content:
      "Cần cải thiện giao diện để thân thiện hơn với người cao tuổi và người khiếm thị.",
  },
  {
    id: "2d9f922d-e7e1-46dc-a65d-cd8883b7f285",
    user: {
      ten: "Ngô Thị Thanh",
      phong_ban: "Sở Khoa học & Công nghệ",
      co_quan: "UBND huyện Thọ Xuân",
      chuc_vu: "Cán bộ",
    },
    createdAt: "2025-02-17T20:07:12Z",
    content:
      "Dữ liệu về doanh nghiệp còn thiếu sót, cần bổ sung danh sách mới thành lập và đã giải thể.",
  },
  {
    id: "153e6d10-7e5e-41a0-a3b7-0bdb35bcc08a",
    user: {
      ten: "Mai Thị Hường",
      phong_ban: "Sở Giao thông",
      co_quan: "UBND thị xã Bỉm Sơn",
      chuc_vu: "Cán bộ",
    },
    createdAt: "2025-02-21T04:43:24Z",
    content:
      "Dữ liệu về doanh nghiệp còn thiếu sót, cần bổ sung danh sách mới thành lập và đã giải thể.",
  },
];
