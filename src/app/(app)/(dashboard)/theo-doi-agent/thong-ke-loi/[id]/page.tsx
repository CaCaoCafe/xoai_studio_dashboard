import ErrorDetail from "./error-detail";

export const metadata = {
  title: "Chi tiết lỗi",
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <ErrorDetail id={id} />;
}
