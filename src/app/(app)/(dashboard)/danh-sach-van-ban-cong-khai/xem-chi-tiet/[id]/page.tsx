
import PublicDocDetail from "./public-doc-detail";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export const metadata = {
  title: "Xem chi tiết văn bản công khai",
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;

  return <PublicDocDetail id={id} />;
}
