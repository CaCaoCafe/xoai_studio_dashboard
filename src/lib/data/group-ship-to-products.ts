import axiosInstance from "../axios";
import { GroupProduct } from "./group-products";
import { GroupShipTo } from "./group-ship-tos";

export type GroupShipToProduct = {
  id: string;
  group_ship_to: GroupShipTo | null;
  group_product: GroupProduct | null;
  max_qty: number | null;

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

export type GroupShipToProductImportResult = {
  message: string;
  total_linked: number;
  filename: string;
};

export type GroupShipToProductImportFormData = {
  client_group_id: string;
  group_ship_to_id: string;
  file: File;
};

export async function getGroupShipToProductList(
  page: number = 1,
  size: number = 10,
  group_ship_to_id?: string,
  group_product_id?: string
): Promise<GroupShipToProductListResponse> {
  const res = await axiosInstance.get(`/group-ship-to-products/`, {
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
  const res = await axiosInstance.post(`/group-ship-to-products/`, payload);
  return res.data;
}

export async function deleteGroupShipToProduct(id: string) {
  const res = await axiosInstance.delete(`/group-ship-to-products/${id}/`);
  return res.data;
}

// import history order
export async function importGroupShipToProductsFromExcel(
  formData: GroupShipToProductImportFormData
): Promise<GroupShipToProductImportResult> {
  const data = new FormData();
  data.append("client_group_id", formData.client_group_id);
  data.append("group_ship_to_id", formData.group_ship_to_id);
  data.append("file", formData.file);
  const res = await axiosInstance.post(`/imports/history-orders`, data);
  return res.data;
}
