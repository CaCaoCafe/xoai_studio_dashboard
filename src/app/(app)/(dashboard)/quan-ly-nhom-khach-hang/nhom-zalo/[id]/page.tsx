import { isValidObjectId } from "@/lib/utils";
import ZaloGrDetail from "./zalo-gr-detail";
import NotFound from "@/components/not-found";
import { serverGet } from "@/lib/axios-server";
import { ZaloGroup } from "@/lib/data/zalo-group";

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
  
  try {
    const zaloGroup = await serverGet<ZaloGroup>(`/zalo-groups/${id}`)
    return <ZaloGrDetail id={id} page={page} zaloGroup={zaloGroup} />;
  } catch (error) {
    console.error("Error fetching Zalo Group:", error);
    return <NotFound />;
  }
}

const getSearchParams = async ({ searchParams }: pageProps) => {
  const params = await searchParams;
  const page = params["trang"] ? parseInt(params["trang"]) : 1;

  return { page };
};
