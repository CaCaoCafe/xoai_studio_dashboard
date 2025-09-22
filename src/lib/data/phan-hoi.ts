import axiosInstance from "../axios";

export type PhanHoiSoTay = {
  id: string;
  doan_hoi_thoai_id: string;
  noi_dung: string;
  nguoi_phan_hoi_id: string;
  loai_phan_hoi: string;
  trang_thai: string | null;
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
  const res = await axiosInstance.get(`/phan-hoi-so-tay/phan-hoi`, {
    params: {
      page,
      size,
    },
  });
  return res.data;
}
