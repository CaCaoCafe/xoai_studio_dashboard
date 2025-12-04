import axiosInstance from "../axios";

export type GroupShipTo = {
  id: string;
  sap_ship_to_id: string;
  zalo_group_id: string;
  ship_to_address: string;
  created_at: string;
  updated_at: string;
};

export type GroupShipToListResponse = {
  items: GroupShipTo[];
  total: number;
  page: number;
  size: number;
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
