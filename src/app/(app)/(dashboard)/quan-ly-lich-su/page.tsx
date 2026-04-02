import type { ChatInterestStatus } from "@/lib/data/lich-su-chat";
import {
  CHAT_INTEREST_STATUS_VALUES,
} from "@/lib/data/lich-su-chat";
import HistoryManager from "./history-manager";

export const metadata = {
  title: "Quản lý lịch sử chat",
};

interface PageProps {
  searchParams: Promise<{
    [key: string]: string | undefined;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { page, q, trangThaiQuanTam } = await getSearchParams(searchParams);
  return (
    <HistoryManager
      initialPage={page}
      initialQuery={q}
      initialInterestStatus={trangThaiQuanTam}
    />
  );
}

const getSearchParams = async (searchParams: PageProps["searchParams"]) => {
  const params = await searchParams;
  const page = params["trang"] ? parseInt(params["trang"], 10) : 1;
  const q = (params["q"] ?? "").trim();
  const statusParam = (params["trang-thai"] ?? "all").trim();

  const trangThaiQuanTam: ChatInterestStatus | "all" =
    CHAT_INTEREST_STATUS_VALUES.includes(statusParam as ChatInterestStatus)
      ? (statusParam as ChatInterestStatus)
      : "all";

  return {
    page: Number.isNaN(page) || page < 1 ? 1 : page,
    q,
    trangThaiQuanTam,
  };
};
