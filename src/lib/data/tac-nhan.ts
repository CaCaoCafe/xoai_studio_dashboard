import axiosInstance from "../axios";

export type TacNhan = {
  id: string;
  ten: string;
  mo_ta: string | null;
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

export async function createTacNhan(
  payload: TaoTacNhanPayload
): Promise<TacNhan> {
  const res = await axiosInstance.post("/tac-nhan/", payload);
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
