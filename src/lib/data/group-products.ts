import axiosInstance from "../axios";

export type GroupProduct = {
  id: string;
  client_group_id: string;
  product_name: string;
  product_name_full: string;
  product_sap_id: string;
  dictionaries: string | null; // max 255 chars
  sap_unit: string | null;
  sell_unit: string | null;
  price: string;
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

export type GroupProductImportResult = {
  message: string;
  total_imported: number;
  filename: string;
};

export type GroupProductImportFormData = {
  client_group_id: string;
  file: File;
};

export type CreateGroupProductPayload = {
  client_group_id: string;
  product_name: string; // max 100 chars
  product_name_full: string; // max 100 chars
  product_sap_id: string; // max 100 chars
  dictionaries?: string; // max 255 chars
  price: string; // max 100 chars only numbers accepted
  sap_unit?: string;
  sell_unit?: string;
  is_active?: boolean;
};

export type UpdateGroupProductPayload = {
  product_name_full?: string; // max 100 chars
  // product_name?: string; // max 100 chars
  product_sap_id?: string; // max 100 chars
  dictionaries?: string; // max 255 chars
  price?: string; // max 100 chars only numbers accepted
  sap_unit?: string;
  sell_unit?: string;
  is_active?: boolean;
};

export async function getGroupProductList(
  client_group_id: string,
  page: number = 1,
  size: number = 10,
  q?: string
): Promise<GroupProductListResponse> {
  const res = await axiosInstance.get(`/group-products`, {
    params: {
      client_group_id,
      page,
      size,
      q,
    },
  });
  return res.data;
}

export async function searchGroupProductList(
  client_group_id: string,
  page: number = 1,
  size: number = 10,
  q: string
): Promise<GroupProductListResponse> {
  const res = await axiosInstance.get(`/group-products/search`, {
    params: {
      client_group_id,
      page,
      size,
      q,
    },
  });
  return res.data;
}

export async function createGroupProduct(
  payload: CreateGroupProductPayload
): Promise<GroupProduct> {
  const res = await axiosInstance.post(`/group-products`, payload);
  return res.data;
}

export async function updateGroupProduct(
  id: string,
  payload: UpdateGroupProductPayload
): Promise<GroupProduct> {
  const res = await axiosInstance.put(`/group-products/${id}`, payload);
  return res.data;
}

export async function deleteGroupProduct(id: string) {
  const res = await axiosInstance.delete(`/group-products/${id}`);
  return res.data;
}

export async function ImportGroupProductsFromExcel(
  formData: GroupProductImportFormData
): Promise<GroupProductImportResult> {
  const data = new FormData();
  data.append("client_group_id", formData.client_group_id);
  data.append("file", formData.file);
  const res = await axiosInstance.post(`/imports/products`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
}