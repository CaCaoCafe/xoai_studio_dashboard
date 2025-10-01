import axiosInstance from "../axios";

export type CoQuan = {
  id: string;
  ten_co_quan: string; // ≤ 100 ký tự
  ma_co_quan: string | null;
  parent_id: string | null;
  hoat_dong: boolean;
  ngay_tao: string; // ISO date-time string
  ngay_cap_nhat: string; // ISO date-time string
};

export type TatCaCoQuanResponse = {
  items: CoQuan[];
  total: number;
  page: number;
  size: number;
};

export type TaoCoQuanPayload = {
  ten_co_quan: string;
  ma_co_quan?: string;
  parent_id?: string;
};

export async function createAgency(payload: TaoCoQuanPayload): Promise<CoQuan> {
  const res = await axiosInstance.post("/co-quan/", payload);
  return res.data;
}

export async function getAgencies(
  page: number,
  size: number
): Promise<TatCaCoQuanResponse> {
  const res = await axiosInstance.get(`/co-quan/?page=${page}&size=${size}`);
  return res.data;
}

export async function getAllAgencies(
  search?: string
): Promise<TatCaCoQuanResponse> {
  const size = 100;
  let page = 1;
  let allAgencies: CoQuan[] = [];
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

    let url = `/co-quan/?size=${size}&page=${page}`;
    if (search) {
      url += `&search=${encodeURIComponent(search)}`;
    }

    const res = await axiosInstance.get(url);
    allAgencies = [...allAgencies, ...res.data.items];

    if (total === 0) {
      total = res.data.total;
    }
    page += 1;

    if (allAgencies.length >= total) {
      hasMoreData = false;
    }
  }

  return {
    items: allAgencies,
    total,
    page: 1,
    size: allAgencies.length,
  };
}

export async function updateAgency(
  id: string,
  payload: TaoCoQuanPayload
): Promise<CoQuan> {
  const res = await axiosInstance.put(`/co-quan/${id}/`, payload);
  return res.data;
}

export async function deleteAgency(id: string) {
  const res = await axiosInstance.delete(`/co-quan/${id}`);
  return res.data;
}
