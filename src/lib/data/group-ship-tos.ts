import axiosInstance from "../axios";

export type GroupShipTo = {
  id: string;
  ship_to_sap_id: string;
  ship_to_sap_name: string;
  client_group_id: string;
  ship_to_address: string | null;
  dictionaries: string | null;

  delivery_days: number[] | null; // 2-7 (monday-saturday)
  delivery_start_hour: number | null;
  delivery_end_hour: number | null;

  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type GroupShipToListResponse = {
  items: GroupShipTo[];
  total: number;
  page: number;
  size: number;
};

export type GroupShipToListParams = {
  q?: string;
  created_at_from?: string;
  created_at_to?: string;
  updated_at_from?: string;
  updated_at_to?: string;
  sort_by?: "created_at" | "updated_at" | "ship_to_address";
  sort_ship_tos?: "asc" | "desc";
};

export type GroupShipToImportResult = {
  message: string;
  total_imported: number;
  filename: string;
};

export type GroupShipToImportFormData = {
  client_group_id: string;
  file: File;
};

export type CreateGroupShipToPayload = {
  ship_to_sap_id: string; // max 100 chars
  ship_to_sap_name: string; // max 100 chars
  client_group_id: string; // zalo group id
  ship_to_address?: string;
  dictionaries?: string;

  delivery_days?: number[];
  delivery_start_hour?: number;
  delivery_end_hour?: number;
};

export type UpdateGroupShipToPayload = {
  ship_to_sap_id?: string; // max 100 chars
  ship_to_sap_name?: string; // max 100 chars
  ship_to_address?: string;
  dictionaries?: string;

  delivery_days?: number[];
  delivery_start_hour?: number;
  delivery_end_hour?: number;
};

export async function getGroupShipToList(
  client_group_id: string,
  page: number = 1,
  size: number = 10,
  params: GroupShipToListParams = {}
): Promise<GroupShipToListResponse> {
  const res = await axiosInstance.get(`/group-ship-tos/`, {
    params: {
      client_group_id,
      page,
      size,
      ...params,
    },
  });
  return res.data;
}

export async function getGroupShipToById(id: string): Promise<GroupShipTo> {
  const res = await axiosInstance.get(`/group-ship-tos/${id}`);
  return res.data;
}

export async function createGroupShipTo(
  payload: CreateGroupShipToPayload
): Promise<GroupShipTo> {
  const res = await axiosInstance.post(`/group-ship-tos/`, payload);
  return res.data;
}

export async function updateGroupShipTo(
  id: string,
  payload: UpdateGroupShipToPayload
): Promise<GroupShipTo> {
  const res = await axiosInstance.put(`/group-ship-tos/${id}`, payload);
  return res.data;
}

export async function deleteGroupShipTo(id: string) {
  const res = await axiosInstance.delete(`/group-ship-tos/${id}`);
  return res.data;
}

export async function ImportGroupShipTosFromExcel(
  formData: GroupShipToImportFormData
): Promise<GroupShipToImportResult> {
  const data = new FormData();
  data.append("client_group_id", formData.client_group_id);
  data.append("file", formData.file);
  const res = await axiosInstance.post(`/imports/ship-tos`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
}
