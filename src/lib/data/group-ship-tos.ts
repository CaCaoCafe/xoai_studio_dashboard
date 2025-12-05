import axiosInstance from "../axios";

export type GroupShipTo = {
  id: string;
  sap_ship_to_id: string;
  zalo_group_id: string;
  ship_to_address: string | null;
  created_at: string;
  updated_at: string;
};

export type GroupShipToListResponse = {
  items: GroupShipTo[];
  total: number;
  page: number;
  size: number;
};

export type CreateGroupShipToPayload = {
  sap_ship_to_id: string; // max 100 chars
  zalo_group_id: string; // zalo group id
  ship_to_address?: string;
};

export type UpdateGroupShipToPayload = {
  sap_ship_to_id?: string; // max 100 chars
  ship_to_address?: string;
};

export async function getGroupShipToList(
  zalo_group_id: string,
  page: number = 1,
  size: number = 10
): Promise<GroupShipToListResponse> {
  const res = await axiosInstance.get(`/group-ship-tos`, {
    params: {
      zalo_group_id,
      page,
      size,
    },
  });
  return res.data;
}

export async function createGroupShipTo(
  payload: CreateGroupShipToPayload
): Promise<GroupShipTo> {
  const res = await axiosInstance.post(`/group-ship-tos`, payload);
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
