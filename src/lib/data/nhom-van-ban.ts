import axiosInstance from "../axios";
import { VanBanListResponse } from "./van-ban";

export type NhomVanBan = {
  id: string;
  parent_id: string | null;
  ten_nhom: string;
  hoat_dong: boolean;
  van_ban: VanBanListResponse | null;
};

export type NhomVanBanListResponse = {
  cac_nhom_van_ban: NhomVanBan[];
  total: number;
  page: number;
  size: number;
};

export type CreateNhomVanBanPayload = {
  ten_nhom: string;
  parent_id?: string;
};

export type UpdateNhomVanBanPayload = {
  ten_nhom: string;
  parent_id?: string;
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getDocumentsGroup(
  skip: number = 0,
  limit: number = 10
): Promise<NhomVanBanListResponse> {
  const res = await axiosInstance.get(`/nhom-van-ban/`, {
    params: {
      skip,
      limit,
    },
  });
  return res.data;
}

export async function getDocumentGroupbyId(
  id: string,
  skip: number = 0,
  limit: number = 10
): Promise<NhomVanBan> {
  const res = await axiosInstance.get(`/nhom-van-ban/${id}`, {
    params: { skip, limit },
  });
  return res.data;
}

export async function createDocumentGroup(
  payload: CreateNhomVanBanPayload
): Promise<NhomVanBan> {
  const res = await axiosInstance.post(`/nhom-van-ban/`, payload);
  return res.data;
}

export async function updateDocumentGroup(
  id: string,
  payload: UpdateNhomVanBanPayload
): Promise<NhomVanBan> {
  const res = await axiosInstance.put(`/nhom-van-ban/${id}`, payload);
  return res.data;
}

export async function deleteDocumentGroup(id: string) {
  await axiosInstance.delete(`/nhom-van-ban/${id}`);
}

export async function getAllDocumentGroups(): Promise<NhomVanBanListResponse> {
  const limit = 100;
  let page = 1;
  let allGroups: NhomVanBan[] = [];
  let total = 0;
  let hasMoreData = true;
  let isFirstRequest = true;

  while (hasMoreData) {
    if (!isFirstRequest) {
      // Wait for 500ms between requests to avoid spamming
      await sleep(500);
    } else {
      isFirstRequest = false;
    }
    const skip = (page - 1) * limit;
    const res = await axiosInstance.get(`/nhom-van-ban/`, {
      params: { skip, limit },
    });
    allGroups = allGroups.concat(res.data.cac_nhom_van_ban);
    total = res.data.total;
    hasMoreData = allGroups.length < total;
    page++;
  }

  return {
    cac_nhom_van_ban: allGroups,
    total,
    page: 1,
    size: total > 0 ? total : allGroups.length,
  };
}
