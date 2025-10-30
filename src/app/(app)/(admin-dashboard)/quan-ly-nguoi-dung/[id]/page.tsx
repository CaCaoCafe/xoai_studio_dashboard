import UserDetailPage from "./user-detail";

export const metadata = {
  title: "Thông tin người dùng",
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <UserDetailPage id={id} />;
}
