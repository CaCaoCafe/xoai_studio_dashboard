import axiosInstance from "../axios";

export type ClientGroup = {
  id: string;
  external_id: string;
  client_group_name: string;
  agent_id?: string | null;
  created_at: string;
  updated_at: string;
};

export type ClientGroupListResponse = {
  items: ClientGroup[];
  total: number;
  page: number;
  size: number;
};

export type ClientGroupCreatePayload = {
  client_group_name: string;
  external_id?: string;
  agent_id?: string;
};

export type ClientGroupUpdatePayload = {
  client_group_name?: string;
  external_id?: string;
  agent_id?: string;
};

export type ClientGroupListParams = {
  q?: string;
  created_at_from?: string;
  created_at_to?: string;
  updated_at_from?: string;
  updated_at_to?: string;
  sort_by?: "created_at" | "updated_at";
  sort_order?: "asc" | "desc";
};

export async function getClientGroupList(
  page: number = 1,
  size: number = 10,
  params: ClientGroupListParams = {}
): Promise<ClientGroupListResponse> {
  const res = await axiosInstance.get(`/client-groups/`, {
    params: {
      page,
      size,
      ...params,
    },
  });
  return res.data;
}

export async function getClientGroupById(id: string): Promise<ClientGroup> {
  const res = await axiosInstance.get(`/client-groups/${id}/`);
  return res.data;
}

export async function searchClientGroups(
  page: number = 1,
  size: number = 10,
  q: string
): Promise<ClientGroupListResponse> {
  const res = await axiosInstance.get(`/client-groups/search/`, {
    params: {
      page,
      size,
      q,
    },
  });
  return res.data;
}

export async function createClientGroup(
  payload: ClientGroupCreatePayload
): Promise<ClientGroup> {
  const res = await axiosInstance.post(`/client-groups/`, payload);
  return res.data;
}

export async function updateClientGroup(
  id: string,
  payload: ClientGroupUpdatePayload
): Promise<ClientGroup> {
  const res = await axiosInstance.put(`/client-groups/${id}`, payload);
  return res.data;
}

export async function deleteClientGroup(id: string) {
  const res = await axiosInstance.delete(`/client-groups/${id}`);
  return res.data;
}
