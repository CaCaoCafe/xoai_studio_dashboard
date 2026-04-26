export interface OrderItem {
  id: string;
  sapId: string;
  productName: string;
  quantity: number;
  unit: 'thùng';
  price: number;
}

export const orderItems: OrderItem[] = [
  {
    id: '1',
    sapId: '104035',
    productName: 'Bánh mì tươi vị cốm 40g',
    quantity: 5,
    unit: 'thùng',
    price: 1_000_000,
  },
  {
    id: '2',
    sapId: '104112',
    productName: 'Sữa chua uống dâu 180ml',
    quantity: 12,
    unit: 'thùng',
    price: 850_000,
  },
  {
    id: '3',
    sapId: '102998',
    productName: 'Bánh quy bơ hộp 300g',
    quantity: 7,
    unit: 'thùng',
    price: 1_450_000,
  },
  {
    id: '4',
    sapId: '103547',
    productName: 'Nước suối 500ml',
    quantity: 20,
    unit: 'thùng',
    price: 120_000,
  },
  {
    id: '5',
    sapId: '105200',
    productName: 'Snack rong biển gói 25g',
    quantity: 15,
    unit: 'thùng',
    price: 980_000,
  },
  {
    id: '6',
    sapId: '106887',
    productName: 'Bánh gạo vị truyền thống 120g',
    quantity: 8,
    unit: 'thùng',
    price: 1_200_000,
  },
  {
    id: '7',
    sapId: '103778',
    productName: 'Sữa tươi thanh trùng 1L',
    quantity: 6,
    unit: 'thùng',
    price: 1_500_000,
  },
  {
    id: '8',
    sapId: '107455',
    productName: 'Bánh tráng cuộn phô mai 100g',
    quantity: 9,
    unit: 'thùng',
    price: 1_350_000,
  },
  {
    id: '9',
    sapId: '108321',
    productName: 'Trà xanh đóng chai 450ml',
    quantity: 18,
    unit: 'thùng',
    price: 260_000,
  },
  {
    id: '10',
    sapId: '109012',
    productName: 'Nước trái cây cam ép 330ml',
    quantity: 14,
    unit: 'thùng',
    price: 1_280_000,
  },
  
  ...Array.from({ length: 40 }).map((_, i) => {
    const index = i + 11;

    return {
      id: index.toString(),
      sapId: (110000 + index).toString(),
      productName: `Mock sản phẩm #${index} – FoodVina`,
      quantity: (index % 20) + 1,
      unit: 'thùng' as const,
      price: 200_000 + index * 35_000,
    };
  }),
];
