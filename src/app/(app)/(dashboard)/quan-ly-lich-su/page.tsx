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
  const { page, keyword, trangThaiQuanTam } = await getSearchParams(searchParams);
  return (
    <HistoryManager
      initialPage={page}
      initialKeyword={keyword}
      initialInterestStatus={trangThaiQuanTam}
    />
  );
}

const getSearchParams = async (searchParams: PageProps["searchParams"]) => {
  const params = await searchParams;
  const pageParam = params["page"] ?? params["trang"];
  const page = pageParam ? parseInt(pageParam, 10) : 1;
  const keyword = (params["keyword"] ?? params["q"] ?? "").trim();
  const statusParam = (params["status"] ?? params["trang-thai"] ?? "all").trim();

  const trangThaiQuanTam: ChatInterestStatus | "all" =
    CHAT_INTEREST_STATUS_VALUES.includes(statusParam as ChatInterestStatus)
      ? (statusParam as ChatInterestStatus)
      : "all";

  return {
    page: Number.isNaN(page) || page < 1 ? 1 : page,
    keyword,
    trangThaiQuanTam,
  };
};
