import ProjectsManagerPage from "../../../quan-ly-du-an/projects-manager";
import OfficesManager from "./offices-manager";

export const metadata = {
  title: "Quản lý văn phòng",
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    [key: string]: string | undefined;
  }>;
}

export default async function Page({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { page } = await getSearchParams({ params, searchParams });
  return <OfficesManager id={id} page={page} />;
}

const getSearchParams = async ({ searchParams }: PageProps) => {
  const params = await searchParams;
  const page = params["trang"] ? parseInt(params["trang"]) : 1;

  return { page };
};
