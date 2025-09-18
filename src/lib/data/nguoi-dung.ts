import axiosInstance from "../axios";

export type NguoiDung = {
  id: string;
  email: string;
  ten: string;
  chuc_vu: string | null;
  gioi_tinh: string | null;
  co_quan_id: string | null;
  hoat_dong: boolean;
  ten_khong_dau: string | null;
  thoi_gian_tao: string; // ISO date string
  thoi_gian_sua: string; // ISO date string
};

export type TatCaNguoiDungResponse = {
  nguoi_dung: NguoiDung[];
  total: number;
  page: number;
  size: number;
};

export async function getAllUsers(
  page?: number,
  size?: number
): Promise<TatCaNguoiDungResponse> {
  const params = new URLSearchParams();
  if (page !== undefined) params.append("page", page.toString());
  if (size !== undefined) params.append("size", size.toString());
  const queryString = params.toString() ? `?${params.toString()}` : "";

  const res = await axiosInstance.get(`/nguoi-dung/${queryString}`);
  return res.data;
}
