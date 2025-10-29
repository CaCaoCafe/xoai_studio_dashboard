import DocEditor from "./doc-editor";

export const metadata = {
  title: "Chỉnh sửa văn bản",
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DocumentPage({ params }: PageProps) {
  const { id } = await params;
  return <DocEditor id={id} />;
}
