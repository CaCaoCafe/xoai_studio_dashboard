import ClientGrManager from "./client-gr-manager";

export const metadata = {
  title: "Quản lý nhóm khách hàng Zalo",
};

interface pageProps {
  searchParams: Promise<{
    [key: string]: string | undefined;
  }>;
}

export default async function Page({ searchParams }: pageProps) {
  const { page } = await getSearchParams({ searchParams });
  return <ClientGrManager page={page} />;
}

const getSearchParams = async ({ searchParams }: pageProps) => {
  const params = await searchParams;
  const page = params["trang"] ? parseInt(params["trang"]) : 1;

  return { page };
};
