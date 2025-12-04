import axiosInstance from "../axios";

export type GroupProduct = {
  id: string;
  zalo_group_id: string;
  product_name: string;
  product_sap_id: string;
  unit: string;
  price: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type GroupProductListResponse = {
  items: GroupProduct[];
  total: number;
  page: number;
  size: number;
};

export async function getGroupProductList(
  zalo_group_id: string,
  page: number = 1,
  size: number = 10,
  q?: string
): Promise<GroupProductListResponse> {
  const res = await axiosInstance.get(`/group-products`, {
    params: {
      zalo_group_id,
      page,
      size,
      q,
    },
  });
  return res.data;
}
