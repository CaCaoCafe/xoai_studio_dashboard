import UserEditor from "./user-editor";

export const metadata = {
  title: "Chỉnh sửa thông tin người dùng",
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <UserEditor id={id} />;
}
