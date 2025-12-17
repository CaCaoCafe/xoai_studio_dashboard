import { isValidObjectId } from "@/lib/utils";
import ClientGrDetail from "./client-gr-detail";
import NotFound from "@/components/not-found";
import { serverGet } from "@/lib/axios-server";
import { ClientGroup } from "@/lib/data/client-group";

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
  const { page, tab } = await getSearchParams(searchParams);
  const { id } = await params;
  if (!isValidObjectId(id)) {
    return <NotFound />;
  }

  try {
    const clientGroup = await serverGet<ClientGroup>(`/client-groups/${id}`);
    return (
      <ClientGrDetail id={id} page={page} tabName={tab} clientGroup={clientGroup} />
    );
  } catch (error) {
    console.error("Error fetching Zalo Group:", error);
    return <NotFound />;
  }
}

const getSearchParams = async (searchParams: pageProps["searchParams"]) => {
  const params = await searchParams;
  const page = params["trang"] ? parseInt(params["trang"]) : 1;
  const tabParam = params["tab"];
  const tab: "ship-to" | "product" =
    tabParam === "ship-to" || tabParam === "product" ? tabParam : "ship-to";

  return { page, tab };
};
