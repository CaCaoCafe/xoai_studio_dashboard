import axiosInstance from "../axios";
import { NguoiDung } from "./nguoi-dung";

export type PhanHoiSoTay = {
  id: string;
  doan_hoi_thoai_id: string;
  noi_dung: string;
  nguoi_phan_hoi_id: string;
  nguoi_dung: NguoiDung;
  loai_phan_hoi: string; // like/dislike | comment
  trang_thai: string | null; // good | bad
  thoi_gian_phan_hoi: string;
};

export type PhanHoiSoTayListResponse = {
  items: PhanHoiSoTay[];
  total: number;
  page: number;
  size: number;
};

export async function getFeedbacks(
  page: number = 1,
  size: number = 10
): Promise<PhanHoiSoTayListResponse> {
  const res = await axiosInstance.get(`/phan-hoi-so-tay/phan_hoi`, {
    params: {
      page,
      size,
    },
  });
  return res.data;
}
