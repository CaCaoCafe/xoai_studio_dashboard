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
  size: number = 10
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

export async function getAllPermissions(): Promise<TatCaQuyenHanResponse> {
  const size = 100;
  let page = 1;
  let allPermissions: QuyenHan[] = [];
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
    const res = await getPermissions(page, size);
    allPermissions = allPermissions.concat(res.items);
    total = res.total;
    hasMoreData = allPermissions.length < total;
    page++;
  }

  return {
    items: allPermissions,
    total,
    page: 1,
    size: allPermissions.length,
  };
}

export async function createPermission(
  payload: TaoQuyenHanPayload
): Promise<QuyenHan> {
  const res = await axiosInstance.post("/quyen-han/", payload);
  return res.data;
}
