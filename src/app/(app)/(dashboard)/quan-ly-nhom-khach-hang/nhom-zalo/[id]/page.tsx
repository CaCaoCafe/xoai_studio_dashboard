import { isValidObjectId } from "@/lib/utils";
import ZaloGrDetail from "./zalo-gr-detail";
import NotFound from "@/components/not-found";

export const metadata = {
  title: "Chi tiết nhóm khách hàng Zalo",
};

interface pageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    [key: string]: string | undefined;
  }>;
}

export default async function Page({ params, searchParams }: pageProps) {
  const { page } = await getSearchParams({ params, searchParams });
  const { id } = await params;
  if(!isValidObjectId(id)){
    return <NotFound />;
  }
  return <ZaloGrDetail id={id} page={page} />;
}

const getSearchParams = async ({ searchParams }: pageProps) => {
  const params = await searchParams;
  const page = params["trang"] ? parseInt(params["trang"]) : 1;

  return { page };
};
