import { Permission, permissions } from "./permissions";

export type Role = {
  id: string;
  ten: string;
  mo_ta: string;
  quyen_han: string[]; // Lưu id quyền
};

export const roles: Role[] = [
  {
    id: "54e5a79a-a367-46fd-8cf1-fad2da047cfb",
    ten: "Admin",
    mo_ta: "Quản trị viên có toàn bộ quyền",
    quyen_han: [
      "bdb9a535-266f-4598-ad90-564cdec28fa3",
      "fcfac94b-ebb8-4ae8-9f80-f2eadc77ffdb",
      "5b5aa4aa-274a-42d1-877a-1929cb937ed3",
      "e6074b7a-f833-4ad5-a804-82ff19900147",
      "7b36dc0f-b7b9-48ed-94cc-c2f0de6d55f4",
      "79c62597-a18a-4e62-a3b6-1b2240e6b200",
      "56ff8b29-5163-4874-8e9c-6dd1a5c83bc1",
      "00db084f-49ae-4b78-b3b3-ecc4e47246b5",
      "5ded0469-ff0a-4531-a0c4-ca1edd42685c",
      "ca808252-d864-43fa-82d6-e23ff5cc4e57",
    ],
  },
  {
    id: "003ea310-cc71-4090-ac81-477d7260d72a",
    ten: "Trưởng phòng",
    mo_ta: "Quản lý phòng ban, có quyền thêm người dùng và xem tất cả sổ tay",
    quyen_han: [
      "e6074b7a-f833-4ad5-a804-82ff19900147",
      "5b5aa4aa-274a-42d1-877a-1929cb937ed3",
      "5ded0469-ff0a-4531-a0c4-ca1edd42685c",
      "ca808252-d864-43fa-82d6-e23ff5cc4e57",
    ],
  },
  {
    id: "504df8d3-6619-4818-a7db-63fd18b3de32",
    ten: "Nhân viên",
    mo_ta: "Nhân viên thông thường, chỉ có quyền xem sổ tay và chat AI",
    quyen_han: [
      "bdb9a535-266f-4598-ad90-564cdec28fa3",
      "5b5aa4aa-274a-42d1-877a-1929cb937ed3",
    ],
  },
  {
    id: "8ede3706-1bb4-4ddb-aca8-5923fb96b688",
    ten: "Hỗ trợ kỹ thuật",
    mo_ta:
      "Nhân viên hỗ trợ kỹ thuật, có quyền cấu hình AI và xem lịch sử hội thoại",
    quyen_han: [
      "00db084f-49ae-4b78-b3b3-ecc4e47246b5",
      "ca808252-d864-43fa-82d6-e23ff5cc4e57",
    ],
  },
];

export default roles;
