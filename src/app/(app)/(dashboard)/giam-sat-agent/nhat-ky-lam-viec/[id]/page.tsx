import LogDetail from "./log-detail";

export const metadata = {
  title: "Chi tiết phiên làm việc",
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <LogDetail id={id} />;
}
