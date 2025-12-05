import axiosInstance from "../axios";

export type ZaloGroup = {
  id: string;
  external_id: string;
  zalo_group_name: string;
  created_at: string;
  updated_at: string;
};

export type ZaloGroupListResponse = {
  items: ZaloGroup[];
  total: number;
  page: number;
  size: number;
};

export type ZaloGroupCreatePayload = {
  zalo_group_name: string;
  external_id?: string;
};

export type ZaloGroupUpdatePayload = {
  zalo_group_name?: string;
  external_id?: string;
};

export async function getZaloGroupList(
  page: number = 1,
  size: number = 10,
  q?: string
): Promise<ZaloGroupListResponse> {
  const res = await axiosInstance.get(`/zalo-groups`, {
    params: {
      page,
      size,
      q,
    },
  });
  return res.data;
}

export async function getZaloGroupById(id: string): Promise<ZaloGroup> {
  const res = await axiosInstance.get(`/zalo-groups/${id}`);
  return res.data;
}

export async function createZaloGroup(
  payload: ZaloGroupCreatePayload
): Promise<ZaloGroup> {
  const res = await axiosInstance.post(`/zalo-groups`, payload);
  return res.data;
}

export async function updateZaloGroup(
  id: string,
  payload: ZaloGroupUpdatePayload
): Promise<ZaloGroup> {
  const res = await axiosInstance.put(`/zalo-groups/${id}`, payload);
  return res.data;
}

export async function deleteZaloGroup(id: string) {
  const res = await axiosInstance.delete(`/zalo-groups/${id}`);
  return res.data;
}
