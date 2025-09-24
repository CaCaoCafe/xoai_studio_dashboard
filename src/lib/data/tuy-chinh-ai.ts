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

// export async function getAllAIConfigs(): Promise<TuyChinhAIListResponse> {

// }