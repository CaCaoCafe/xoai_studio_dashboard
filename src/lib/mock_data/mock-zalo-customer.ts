export type ZaloCustomer = {
  id: string;
  name: string;
  shipTo: string;
  shipToSapId: string;
  createdAt: string;
  updatedAt: string;
};

export const zaloCustomers: ZaloCustomer[] = [
  {
    id: "1",
    name: "Anh Thắng",
    shipTo: "Vinschool - Cầu Giấy",
    shipToSapId: "10001234",
    createdAt: "12:00 01/12/2025",
    updatedAt: "12:00 03/12/2025",
  },
  {
    id: "2",
    name: "Anh Thắng",
    shipTo: "Vinschool - Thanh Xuân",
    shipToSapId: "10001235",
    createdAt: "12:00 01/12/2025",
    updatedAt: "12:00 03/12/2025",
  },
  {
    id: "3",
    name: "Anh Thắng",
    shipTo: "Vinschool - Đống Đa",
    shipToSapId: "10001236",
    createdAt: "12:00 01/12/2025",
    updatedAt: "12:00 03/12/2025",
  },
  {
    id: "4",
    name: "Anh Thắng",
    shipTo: "Vinschool - Hà Đông",
    shipToSapId: "10001237",
    createdAt: "12:00 01/12/2025",
    updatedAt: "12:00 03/12/2025",
  },
  {
    id: "5",
    name: "Chị Lan",
    shipTo: "Vinschool - Lê Chân, Hải Phòng",
    shipToSapId: "10005221",
    createdAt: "12:00 01/12/2025",
    updatedAt: "12:00 03/12/2025",
  },
  {
    id: "6",
    name: "Chị Hương Giang",
    shipTo: "Vinschool - Bắc Giang",
    shipToSapId: "10005222",
    createdAt: "12:00 01/12/2025",
    updatedAt: "12:00 03/12/2025",
  },
  {
    id: "7",
    name: "Anh Thắng Nguyễn",
    shipTo: "Vinschool - Hoàn Kiếm",
    shipToSapId: "10005234",
    createdAt: "12:00 01/12/2025",
    updatedAt: "12:00 03/12/2025",
  },
  {
    id: "8",
    name: "Bạn Linh",
    shipTo: "Vinschool - Hưng Yên",
    shipToSapId: "10005245",
    createdAt: "12:00 01/12/2025",
    updatedAt: "12:00 03/12/2025",
  },
  {
    id: "9",
    name: "Anh Quang",
    shipTo: "Vinschool - Đống Đa",
    shipToSapId: "10002222",
    createdAt: "12:00 01/12/2025",
    updatedAt: "12:00 03/12/2025",
  },
  {
    id: "10",
    name: "Anh Quân",
    shipTo: "Vinschool - Quảng Ninh",
    shipToSapId: "10003422",
    createdAt: "12:00 01/12/2025",
    updatedAt: "12:00 03/12/2025",
  },

  ...Array.from({ length: 40 }, (_, i) => {
    const id = 11 + i;
    return {
      id: id.toString(),
      name: `Khách hàng ${i + 1}`,
      shipTo: `Vinschool - Khu vực ${i + 1}`,
      shipToSapId: `2000${100 + i}`,
      createdAt: "12:00 01/12/2025",
      updatedAt: "12:00 03/12/2025",
    };
  })
];
