import RoleEditor from "./role-editor";

export const metadata = {
  title: "Chỉnh sửa tác nhân",
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <RoleEditor id={id} />;
}
