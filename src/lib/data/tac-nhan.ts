import axiosInstance from "../axios";
import { QuyenHan } from "./quyen-han";

export type TacNhan = {
  id: string;
  ten: string;
  mo_ta: string | null;
  quyen_han: QuyenHan[];
  thoi_gian_tao: string; // ISO
  thoi_gian_sua: string; // ISO
};

export type TacNhanListResponse = {
  items: TacNhan[];
  total: number;
  page: number;
  size: number;
};

export type TaoTacNhanPayload = {
  ten: string;
  mo_ta?: string;
};

export type UpdateTacNhanPayload = {
  ten: string;
  mo_ta?: string;
  quyen_han_ids?: string[];
};

export type AssignPayload = {
  quyen_han_ids: string[];
};

export type AssignSuccess = {
  assigned_count: number;
  total_requested: number;
  message: string;
};

export async function getTacNhans(
  page: number = 1,
  size: number = 10
): Promise<TacNhanListResponse> {
  const res = await axiosInstance.get(`/tac-nhan/`, {
    params: {
      page,
      size,
    },
  });
  return res.data;
}

export async function getAllTacNhan(): Promise<TacNhanListResponse> {
  const size = 100;
  let page = 1;
  let allTacNhans: TacNhan[] = [];
  let total = 0;
  let hasMoreData = true;
  let isFirstRequest = true;

  const sleep = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));
  while (hasMoreData) {
    if (!isFirstRequest) {
      // Wait for 500ms between requests to avoid spamming
      await sleep(500);
    } else {
      isFirstRequest = false;
    }

    const res = await getTacNhans(page, size);
    allTacNhans = [...allTacNhans, ...res.items];
    total = res.total;
    hasMoreData = allTacNhans.length < total;
    page++;
  }
  return {
    items: allTacNhans,
    total,
    page: 1,
    size: allTacNhans.length,
  };
}

export async function getTacNhanById(tacnhanId: string): Promise<TacNhan> {
  const res = await axiosInstance.get(`/tac-nhan/${tacnhanId}`);
  return res.data;
}

export async function createTacNhan(
  payload: TaoTacNhanPayload
): Promise<TacNhan> {
  const res = await axiosInstance.post("/tac-nhan/", payload);
  return res.data;
}

export async function updateTacNhan(
  tacnhanId: string,
  payload: Partial<UpdateTacNhanPayload>
): Promise<TacNhan> {
  const res = await axiosInstance.put(`/tac-nhan/${tacnhanId}`, payload);
  return res.data;
}

export async function deleteTacNhan(tacnhanId: string) {
  const res = await axiosInstance.delete(`/tac-nhan/${tacnhanId}`);
  return res.data;
}

export async function assignQuyenHantoTacNhan(
  tacnhanId: string,
  payload: AssignPayload
): Promise<AssignSuccess> {
  const res = await axiosInstance.post(
    `/tac-nhan-quyen-han/${tacnhanId}/assign-multiple`,
    payload
  );
  return res.data;
}
