import { User } from "../quan-ly-nguoi-dung/users-manager";

export type Conversation = {
  id: string;
  user: Pick<User, "ten" | "phong_ban">;
  updatedAt: string;
};

export const conversations: Conversation[] = [
  {
    id: "655013ce-68e9-4468-b9e3-cf103a9e0026",
    user: { ten: "Nguyễn Văn Hùng", phong_ban: "Ban Chỉ huy PCTT & TKCN" },
    updatedAt: "2024-06-06T09:29:07Z",
  },
  {
    id: "092fcde8-9155-4157-917b-551253f04bc3",
    user: { ten: "Lê Thị Mai", phong_ban: "Thư viện tỉnh" },
    updatedAt: "2024-04-01T22:45:56Z",
  },
  {
    id: "7d61c189-2132-481d-89f1-5c9006dc57fc",
    user: { ten: "Phạm Thị Hạnh", phong_ban: "Sở Nội vụ" },
    updatedAt: "2024-08-10T06:22:37Z",
  },
  {
    id: "72ed079f-9f01-4441-a099-668f161d0535",
    user: { ten: "Vũ Mạnh Cường", phong_ban: "Sở Y tế" },
    updatedAt: "2024-02-21T06:16:55Z",
  },
  {
    id: "cbe6f20e-811a-477b-bf21-50b7fcf8020d",
    user: { ten: "Lê Thị Hồng", phong_ban: "Sở Thông tin & Truyền thông" },
    updatedAt: "2024-11-02T16:06:51Z",
  },
  {
    id: "a9a92c5b-a0dc-479c-a67f-8ea63274928c",
    user: { ten: "Bùi Thị Lan", phong_ban: "Sở Ngoại vụ" },
    updatedAt: "2024-06-30T17:30:33Z",
  },
  {
    id: "e8e05f44-5195-4c14-abba-ace387043645",
    user: { ten: "Trần Văn Dũng", phong_ban: "Sở Tư pháp" },
    updatedAt: "2024-01-28T12:13:13Z",
  },
  {
    id: "836bf603-a2fa-4cf0-9d60-b9ac0eddb885",
    user: { ten: "Ngô Thị Thu Hà", phong_ban: "Sở Văn hóa, Thể thao & Du lịch" },
    updatedAt: "2024-03-13T15:25:51Z",
  },
  {
    id: "c17908be-e416-4cf8-bc3d-beba9f6afb99",
    user: { ten: "Đinh Văn Hòa", phong_ban: "Trung tâm Xúc tiến Đầu tư" },
    updatedAt: "2024-03-05T14:03:06Z",
  },
  {
    id: "c1407010-b452-482e-b559-be80d9f0835c",
    user: { ten: "Nguyễn Thị Hoa", phong_ban: "Ban Quản lý Khu công nghiệp" },
    updatedAt: "2024-01-14T20:14:41Z",
  },
  {
    id: "2ce87dab-cda5-40b9-b781-375ecf8f954a",
    user: { ten: "Lâm Quốc Việt", phong_ban: "Sở Giao thông Vận tải" },
    updatedAt: "2024-09-15T18:23:34Z",
  },
  {
    id: "4563b739-0dfb-44a1-9abf-37ebb76cc0b6",
    user: { ten: "Hoàng Thị Kim Oanh", phong_ban: "Sở Nông nghiệp & PTNT" },
    updatedAt: "2024-10-27T13:26:07Z",
  },
  {
    id: "ffe5e5f0-4e78-422a-8fb7-35274d814565",
    user: { ten: "Đỗ Minh Tiến", phong_ban: "Sở Giao thông Vận tải" },
    updatedAt: "2024-10-17T02:09:03Z",
  },
  {
    id: "f973854a-a6aa-46b0-b287-530e80878745",
    user: { ten: "Nguyễn Hải Yến", phong_ban: "Sở Nội vụ" },
    updatedAt: "2024-11-04T09:36:05Z",
  },
  {
    id: "78c6a930-2405-4f38-88c9-19468c6be155",
    user: { ten: "Phan Văn Hậu", phong_ban: "Ban Quản lý Khu công nghiệp" },
    updatedAt: "2024-07-28T11:37:50Z",
  },
  {
    id: "0da494ad-e62a-47f6-94f1-6faad0722c69",
    user: { ten: "Tạ Hoài Nam", phong_ban: "Sở Giáo dục & Đào tạo" },
    updatedAt: "2024-09-24T04:28:37Z",
  },
  {
    id: "36536eb9-68db-4d59-91ff-8f410a5d2c8e",
    user: { ten: "Vũ Hoàng Long", phong_ban: "Sở Văn hóa, Thể thao & Du lịch" },
    updatedAt: "2024-02-05T13:26:52Z",
  },
  {
    id: "4e60c643-25f2-41ee-a5f4-78b70ffbcd47",
    user: { ten: "Lương Ngọc Minh", phong_ban: "Sở Giáo dục & Đào tạo" },
    updatedAt: "2024-03-17T16:23:21Z",
  },
  {
    id: "c3e2a976-468d-4791-a8f1-d1c2a40871b5",
    user: { ten: "Phùng Thị Hồng", phong_ban: "Sở Thông tin & Truyền thông" },
    updatedAt: "2024-04-25T09:27:20Z",
  },
  {
    id: "4417c232-354f-404c-afa2-d80b3c6244e9",
    user: { ten: "Nguyễn Trọng Đức", phong_ban: "Sở Tư pháp" },
    updatedAt: "2024-03-21T18:47:23Z",
  },
];

