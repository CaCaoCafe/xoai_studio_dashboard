import NotFound from "@/components/not-found";
import { serverGet } from "@/lib/axios-server";
import { ClientGroup } from "@/lib/data/client-group";
import { isValidObjectId } from "@/lib/utils";
import ShipToProducts from "./ship-to-products";
import { GroupShipTo } from "@/lib/data/group-ship-tos";

export const metadata = {
  title: "Danh sách sản phẩm Ship-to",
};

interface PageProps {
  params: Promise<{
    id: string;
    ship_to_id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { ship_to_id, id } = await params;

  if (!isValidObjectId(id) || !isValidObjectId(ship_to_id)) {
    return <NotFound />;
  }

  try {
    const clientGroup = await serverGet<ClientGroup>(`/client-groups/${id}`);
    const shipTo = await serverGet<GroupShipTo>(`/group-ship-tos/${ship_to_id}`);
    return (
      <ShipToProducts
        clientGroupId={id}
        shipToId={ship_to_id}
        clientGroup={clientGroup}
        shipTo={shipTo}
      />
    );
  } catch (error) {
    console.error("Error:", error);
    return <NotFound />;
  }
}
