import {
  LeftSidebarToggle,
  RightSidebarToggle,
} from "@/components/sidebar/sidebar-toggle";
import LegalDocsManager from "./legal-docs-manager";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    [key: string]: string | undefined;
  }>;
}

export const metadata = {
  title: "Quản lý hồ sơ pháp lý",
};

export default async function Page({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { page } = await getSearchParams({ params, searchParams });

  return <LegalDocsManager id={id} page={page} />;
}

const getSearchParams = async ({ searchParams }: PageProps) => {
  const params = await searchParams;
  const page = params["trang"] ? parseInt(params["trang"]) : 1;

  return { page };
};
