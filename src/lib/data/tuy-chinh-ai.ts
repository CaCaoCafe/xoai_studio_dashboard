import axiosInstance from "../axios";

export type TuyChinhAI = {
  id: string;
  nguoi_dung_id: string;
  ten: string;
  luu_y_he_thong: string;
  du_lieu_noi_dung: string;
  hoat_dong: boolean;
  thoi_gian_tao: string; // ISO
  thoi_gian_sua: string; // ISO
};

export type TuyChinhAIListResponse = {
  items: TuyChinhAI[];
  total: number;
  page: number;
  size: number;
};

export type TaoTuyChinhAIPayload = {
  ten: string;
  luu_y_he_thong: string;
  du_lieu_noi_dung: string;
};

export type CapNhatTuyChinhAIPayload = {
  ten?: string;
  luu_y_he_thong?: string;
  du_lieu_noi_dung?: string;
  hoat_dong?: boolean;
};

export async function getTuyChinhAI(): Promise<TuyChinhAIListResponse> {
  const res = await axiosInstance.get("/tuy-chinh-ai/?page=1&size=10");
  return res.data;
}

export async function updateTuyChinhAI(
  id: string,
  payload: CapNhatTuyChinhAIPayload
): Promise<TuyChinhAI> {
  const res = await axiosInstance.put(`/tuy-chinh-ai/${id}`, payload);
  return res.data;
}

export async function createTuyChinhAI(
  payload: TaoTuyChinhAIPayload
): Promise<TuyChinhAI> {
  const res = await axiosInstance.post("/tuy-chinh-ai/", payload);
  return res.data;
}