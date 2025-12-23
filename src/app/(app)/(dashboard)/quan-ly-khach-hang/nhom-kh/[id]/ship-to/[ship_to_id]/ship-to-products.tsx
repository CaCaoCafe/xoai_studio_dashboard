"use client";

import { Button } from "@/components/ui/button";
import { ClientGroup } from "@/lib/data/client-group";
import { MoveLeft } from "lucide-react";
import Link from "next/link";

interface ShipToProductsProps {
  clientGroupId: string;
  shipToId: string;
  clientGroup: ClientGroup;
}

export default function ShipToProducts({
  clientGroupId,
  shipToId,
  clientGroup,
}: ShipToProductsProps) {
  return (
    <>
      <div className="ml-4 flex items-center gap-2">
        <Button asChild variant="ghost" className="" size="icon">
          <Link href={`/quan-ly-khach-hang/nhom-kh/${clientGroupId}`}>
            <MoveLeft className="size-6!" />
          </Link>
        </Button>
        <h1 className="text-[22px]">Nhóm: {clientGroup.client_group_name}</h1>
      </div>

      <div className="mt-4 py-4 md:ml-4 mb-4 md:rounded-xl bg-background flex flex-col flex-1">
        {/* ship-to product table */}
      </div>
    </>
  );
}
