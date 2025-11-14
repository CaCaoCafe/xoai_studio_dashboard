import ErrorsLogs from "./errors-logs";

export const metadata = {
  title: "Thống kê lỗi",
};

interface pageProps {
  searchParams: Promise<{
    [key: string]: string | undefined;
  }>;
}
export default async function Page({ searchParams }: pageProps) {
  const { page } = await getSearchParams({ searchParams });
  return <ErrorsLogs page={page} />;
}

const getSearchParams = async ({ searchParams }: pageProps) => {
  const params = await searchParams;
  const page = params["trang"] ? parseInt(params["trang"]) : 1;

  return { page };
};
