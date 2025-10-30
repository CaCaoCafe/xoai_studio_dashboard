import axiosInstance from "../axios";
import { CoQuan } from "./co-quan";
import { TacNhan } from "./tac-nhan";

export type NguoiDung = {
  id: string;
  email: string;
  ten: string;
  chuc_vu: string | null;
  gioi_tinh: string | null;
  co_quan_id: string | null;
  co_quan: CoQuan | null;
  tac_nhan: TacNhan[];
  hoat_dong: boolean;
  ten_khong_dau: string | null;
  thoi_gian_tao: string; // ISO date string
  thoi_gian_sua: string; // ISO date string
};

export type AuthResponse = {
  token: {
    access_token: string;
    token_type: string;
  };
  user: NguoiDung;
};

export type TatCaNguoiDungResponse = {
  nguoi_dung: NguoiDung[];
  total: number;
  page: number;
  size: number;
};

export type TaoNguoiDungPayload = {
  email: string;
  password: string;
  ten: string;
  chuc_vu?: string;
  gioi_tinh?: string;
  co_quan_id?: string;
};

export type CapNhatNguoiDungPayload = {
  ten?: string;
  chuc_vu?: string;
  gioi_tinh?: string;
  co_quan_id?: string;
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

export async function createUser(
  payload: TaoNguoiDungPayload
): Promise<NguoiDung> {
  const res = await axiosInstance.post("/nguoi-dung/", payload);
  return res.data;
}

export async function getUserById(id: string): Promise<NguoiDung> {
  const res = await axiosInstance.get(`/nguoi-dung/${id}`);
  return res.data;
}

export async function updateUser(
  id: string,
  payload: CapNhatNguoiDungPayload
): Promise<NguoiDung> {
  const res = await axiosInstance.put(`/nguoi-dung/${id}`, payload);
  return res.data;
}

export async function deleteUser(id: string) {
  const res = await axiosInstance.delete(`/nguoi-dung/${id}`);
  return res.data;
}

export async function resendOTP(email: string) {
  const res = await axiosInstance.post(`/nguoi-dung/resend-otp`, { email });
  return res.data;
}

export async function assignTacnhanToNguoidung(
  nguoiDungId: string,
  tacnhanIds: string
) {
  const res = await axiosInstance.post(
    `/nguoi-dung-tac-nhan/${nguoiDungId}/assign/${tacnhanIds}`
  );
  return res.data;
};

export async function unassignTacnhanFromNguoidung(
  nguoiDungId: string,
  tacnhanIds: string
) {
  const res = await axiosInstance.post(
    `/nguoi-dung-tac-nhan/${nguoiDungId}/unassign/${tacnhanIds}`
  );
  return res.data;
};
