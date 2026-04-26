export type Product = {
  id: string;
  name: string;
  sapId: string;
  unit: string;
  priceVnd: string;
};

export const products: Product[] = [
  { id: "1",  name: "Dầu ăn Tường An",       sapId: "40001230", unit: "Chai 1L",    priceVnd: "54,000"  },
  { id: "2",  name: "Xà phòng Lifebuoy",     sapId: "40004561", unit: "Bánh",       priceVnd: "18,500"  },
  { id: "3",  name: "Nước rửa chén Sunlight", sapId: "40007822", unit: "Chai 750ml", priceVnd: "29,000"  },
  { id: "4",  name: "Bột giặt OMO",          sapId: "40009987", unit: "Gói 3kg",    priceVnd: "165,000" },
  { id: "5",  name: "Sữa tắm Dove",          sapId: "40003277", unit: "Chai 530ml", priceVnd: "125,000" },
  { id: "6",  name: "Xà bông giặt Lix",      sapId: "40006512", unit: "Bánh",       priceVnd: "11,000"  },
  { id: "7",  name: "Dầu gội Clear Men",     sapId: "40008821", unit: "Chai 630g",  priceVnd: "142,000" },
  { id: "8",  name: "Dầu ăn Simply",         sapId: "40002144", unit: "Can 2L",     priceVnd: "98,000"  },
  { id: "9",  name: "Nước lau sàn Gift",     sapId: "40005498", unit: "Chai 1L",    priceVnd: "34,000"  },
  { id: "10", name: "Xà phòng Safeguard",    sapId: "40006789", unit: "Bánh",       priceVnd: "17,000"  },
  ...Array.from({ length: 40 }, (_, i) => ({
    id: (11 + i).toString(),
    name: `Sản phẩm ${i + 1}`,
    sapId: `5000${(i + 1).toString().padStart(4, "0")}`,
    unit: ["Chai 1L", "Bánh", "Chai 750ml", "Gói 3kg", "Chai 530ml", "Can 2L"][i % 6],
    priceVnd: (10000 + i * 1200).toLocaleString("en-US"),
  }))
];
