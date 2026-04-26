import axiosInstance from "../axios";

export type ZaloClient = {
  id: string;
  client_zalo_name: string;
  client_sap_id: string;
  client_group_id: string;
  phone: string | null;
  email: string | null;
  created_at: string;
  updated_at: string;
};

export type ZaloClientListResponse = {
  items: ZaloClient[];
  total: number;
  page: number;
  size: number;
};

export type CreateZaloClientPayload = {
  client_zalo_name: string; // max 100 chars
  client_sap_id: string; // max 100 chars
  client_group_id: string; // zalo group id
  phone?: string;
  email?: string;
};

export async function createZaloClient(
  payload: CreateZaloClientPayload
): Promise<ZaloClient> {
  const res = await axiosInstance.post(`/clients/`, payload);
  return res.data;
}
