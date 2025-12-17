import OrderList from "./order-list";

export const metadata = {
  title: "Theo dõi đơn hàng",
};

interface pageProps {
  searchParams: Promise<{
    [key: string]: string | undefined;
  }>;
}

export default async function Page({ searchParams }: pageProps) {
  const { page } = await getSearchParams({ searchParams });
  return <OrderList page={page} />;
}

const getSearchParams = async ({ searchParams }: pageProps) => {
  const params = await searchParams;
  const page = params["trang"] ? parseInt(params["trang"]) : 1;

  return { page };
};
