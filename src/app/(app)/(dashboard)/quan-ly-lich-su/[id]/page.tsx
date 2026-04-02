import HistoryDetail from "./history-detail";

export const metadata = {
  title: "Chi tiết lịch sử chat",
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <HistoryDetail id={id} />;
}
