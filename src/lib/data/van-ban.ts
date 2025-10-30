import axiosInstance from "../axios";
import { CoQuan } from "./co-quan";

export type VanBan = {
  id: string;
  co_quan_ban_hanh: string | null;
  co_quan: CoQuan | null;
  tieu_de: string | null;
  tieu_de_khong_dau: string | null;
  ten_van_ban: string | null;
  ten_van_ban_khong_dau: string | null;
  tai_lieu_dinh_kem: string | null;
  ma_van_ban: string | null;
  dieu_khoan_van_ban: string | null;
  loai_van_ban: string | null;
  nguoi_soan_thao: string | null;
  nguoi_soan_thao_khong_dau: string | null;
  ngay_ban_hanh: string | null;
  ngay_ap_dung: string | null;
  ngay_het_han: string | null;
  trang_thai: string | null;
  nguoi_ky: string | null;
  nguoi_ky_khong_dau: string | null;
  tom_tat: string | null;
  duong_dan: string | null;
  hoat_dong: boolean;
  hieu_luc: boolean;
  thoi_gian_tao: string; // ISO
  thoi_gian_sua: string; // ISO
};

export type VanBanListResponse = {
  cac_van_ban: VanBan[];
  total: number;
  page: number;
  size: number;
};

export type TaoVanBanPayload = {
  tieu_de: string;
  loai_van_ban: string;
  co_quan_ban_hanh?: string;
  nhom_van_ban_id?: string;
  tai_lieu_dinh_kem?: string;
  ma_van_ban?: string;
  ngay_ban_hanh?: string;
  trang_thai?: string;
  nguoi_ky?: string;
  tom_tat?: string;
  duong_dan?: string;
  hieu_luc?: boolean;
}

export async function uploadVanban(
  files: File | File[],
  onProgress?: (progress: number) => void
) {
  const formData = new FormData();
  if (Array.isArray(files)) {
    for (const file of files) {
      formData.append("files", file);
    }
  } else {
    formData.append("files", files);
  }

  const res = await axiosInstance.post(`/van-ban/upload/`, formData, {
    onUploadProgress: (progressEvent) => {
      try {
        const total = (progressEvent.total as number | undefined) ?? undefined;
        const loaded = progressEvent.loaded ?? 0;
        // Axios >=1 also provides progress (0..1)
        const ratio =
          (total && total > 0 ? loaded / total : undefined) ??
          // Support Axios progress (0..1) if available
          (typeof (progressEvent as any).progress === "number"
            ? (progressEvent as any).progress
            : undefined);
        if (ratio !== undefined) {
          const percent = Math.max(0, Math.min(100, Math.round(ratio * 100)));
          onProgress?.(percent);
        }
      } catch {}
    },
  });
  return res.data;
}

export async function createVanban(
  payload: TaoVanBanPayload
): Promise<VanBan> {
  const res = await axiosInstance.post(`/van-ban/`, payload);
  return res.data;
}

export async function getDocuments(
  skip: number = 0,
  limit: number = 10
): Promise<VanBanListResponse> {
  const res = await axiosInstance.get(`/van-ban/`, {
    params: {
      skip,
      limit,
    },
  });
  return res.data;
}

export async function getDocumentById(id: string): Promise<VanBan> {
  const res = await axiosInstance.get(`/van-ban/${id}`);
  return res.data;
}

export async function deleteDocument(id: string) {
  const res = await axiosInstance.delete(`/van-ban/${id}`);
  return res.data;
}
