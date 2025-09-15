export type Permission = {
  id: string;
  ten: string;
  mo_ta: string;
};

export const permissions: Permission[] = [
  {
    id: "bdb9a535-266f-4598-ad90-564cdec28fa3",
    ten: "Chat với trợ lý ảo AI",
    mo_ta: "Cho phép cán bộ, công chức chat với trợ lý ảo AI",
  },
  {
    id: "fcfac94b-ebb8-4ae8-9f80-f2eadc77ffdb",
    ten: "Tạo sổ mới",
    mo_ta: "Cho phép cán bộ, công chức tạo sổ tay mới",
  },
  {
    id: "5b5aa4aa-274a-42d1-877a-1929cb937ed3",
    ten: "Cho phép xem sổ tay các phòng ban khác",
    mo_ta: "Cho phép cán bộ, công chức xem sổ tay thuộc các phòng ban khác",
  },
  {
    id: "e6074b7a-f833-4ad5-a804-82ff19900147",
    ten: "Thêm mới người dùng",
    mo_ta: "Cho phép thêm mới cán bộ, công chức",
  },
  {
    id: "7b36dc0f-b7b9-48ed-94cc-c2f0de6d55f4",
    ten: "Sửa thông tin người dùng",
    mo_ta: "Cho phép sửa lại các thông tin của cán bộ, công chức",
  },
  {
    id: "79c62597-a18a-4e62-a3b6-1b2240e6b200",
    ten: "Xóa người dùng",
    mo_ta: "Cho phép xóa cán bộ, công chức trong danh sách",
  },
  {
    id: "56ff8b29-5163-4874-8e9c-6dd1a5c83bc1",
    ten: "Quyền hạn",
    mo_ta: "Cho phép thêm, sửa, xóa quyền hạn của các cán bộ, công chức",
  },
  {
    id: "00db084f-49ae-4b78-b3b3-ecc4e47246b5",
    ten: "Cấu hình trợ lý ảo AI",
    mo_ta: "Cho phép cấu hình lại các thông số của trợ lý ảo AI",
  },
  {
    id: "5ded0469-ff0a-4531-a0c4-ca1edd42685c",
    ten: "Phản hồi của người dùng",
    mo_ta:
      "Cho phép cán bộ, công chức xem được toàn bộ phản hồi của người dùng",
  },
  {
    id: "ca808252-d864-43fa-82d6-e23ff5cc4e57",
    ten: "Lịch sử hội thoại",
    mo_ta: "Cho phép cán bộ, công chức xem toàn bộ lịch sử hội thoại",
  },
];

export default permissions;
