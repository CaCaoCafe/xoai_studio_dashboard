import axiosInstance from "../axios";

export type QuyenHan = {
  id: string;
  ten: string;
  mo_ta: string | null;
  thoi_gian_tao: string; // ISO
  thoi_gian_sua: string; // ISO
};

export type TatCaQuyenHanResponse = {
  items: QuyenHan[];
  total: number;
  page: number;
  size: number;
};

export type TaoQuyenHanPayload = {
  ten: string;
  mo_ta?: string;
};

export async function getPermissions(
  page: number = 1,
  size: number = 10,
//   search?: string
): Promise<TatCaQuyenHanResponse> {
  const res = await axiosInstance.get(`/quyen-han/`, {
    params: {
      page,
      size,
      // ...(search ? { search } : {}),
    },
  });
  return res.data;
}

export async function createPermission(
  payload: TaoQuyenHanPayload
): Promise<QuyenHan> {
  const res = await axiosInstance.post("/quyen-han/", payload);
  return res.data;
}
