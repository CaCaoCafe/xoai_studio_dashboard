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
