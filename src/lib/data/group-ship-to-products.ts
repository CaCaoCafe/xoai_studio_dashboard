import axiosInstance from "../axios";
import { GroupProduct } from "./group-products";
import { GroupShipTo } from "./group-ship-tos";

export type GroupShipToProduct = {
  id: string;
  group_ship_to: GroupShipTo | null;
  group_product: GroupProduct | null;

  created_at: string;
  updated_at: string;
};

export type GroupShipToProductListResponse = {
  items: GroupShipToProduct[];
  total: number;
  page: number;
  size: number;
};

export type CreateGroupShipToProductPayload = {
  group_ship_to_id: string;
  group_product_id: string;
};

export async function getGroupShipToProductList(
  page: number = 1,
  size: number = 10,
  group_ship_to_id?: string,
  group_product_id?: string
): Promise<GroupShipToProductListResponse> {
  const res = await axiosInstance.get(`/group-ship-to-products`, {
    params: {
      page,
      size,
      group_ship_to_id,
      group_product_id,
    },
  });
  return res.data;
}

export async function createGroupShipToProduct(
  payload: CreateGroupShipToProductPayload
): Promise<GroupShipToProduct> {
  const res = await axiosInstance.post(`/group-ship-to-products`, payload);
  return res.data;
}

export async function deleteGroupShipToProduct(id: string) {
  const res = await axiosInstance.delete(`/group-ship-to-products/${id}`);
  return res.data;
}
