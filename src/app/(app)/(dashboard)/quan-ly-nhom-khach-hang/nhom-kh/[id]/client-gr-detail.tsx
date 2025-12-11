"use client";

import { Button } from "@/components/ui/button";
import {
  MoveLeft,
  SearchIcon,
} from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import ProductTab from "./product-tab";
import ShipToTab from "./ship-to-tab";
import Link from "next/link";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import React from "react";
import type { ClientGroup } from "@/lib/data/client-group";
import { useRouter } from "next/navigation";

interface ClientGrDetailProps {
  id: string;
  page: number;
  tabName: "ship-to" | "product";
  clientGroup: ClientGroup;
}

export default function ClientGrDetail({ id, page, tabName, clientGroup }: ClientGrDetailProps) {
  const router = useRouter();
  const [tab, setTab] = React.useState<"ship-to" | "product">(tabName);
  // Search state
  const [searchQuery, setSearchQuery] = React.useState("");
  
  const handleTabChange = (value: string) => {
    if (value === "ship-to" || value === "product") {
      setTab(value);
      setSearchQuery("");
      router.replace(`/quan-ly-nhom-khach-hang/nhom-kh/${id}?tab=${value}`);
    }
  };
  
  

  return (
    <>
      <div className="ml-4 flex items-center gap-2">
        <Button asChild variant="ghost" className="" size="icon">
          <Link href="/quan-ly-nhom-khach-hang/">
            <MoveLeft className="size-6!" />
          </Link>
        </Button>
        <h1 className="text-[22px]">Nhóm Zalo: {clientGroup.client_group_name}</h1>
      </div>

      <div className="mt-4 py-4 md:ml-4 mb-4 md:rounded-xl bg-background flex flex-col flex-1">
        <Tabs value={tab} onValueChange={handleTabChange} className="w-full flex-1">
          <div className="flex flex-col md:flex-row justify-between md:items-center px-4 gap-4">
            <TabsList className="bg-transparent justify-start gap-4 py-0">
              <TabsTrigger
                value="ship-to"
                className="bg-transparent h-12 text-muted-foreground font-medium data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 text-base focus-visible:ring-0 focus-visible:outline-none"
              >
                Danh sách Ship-to
              </TabsTrigger>
              <TabsTrigger
                value="product"
                className="bg-transparent h-12 text-muted-foreground font-medium data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 text-base focus-visible:ring-0 focus-visible:outline-none"
              >
                Danh sách sản phẩm
              </TabsTrigger>
            </TabsList>

            <InputGroup className="w-full  md:w-auto lg:w-[360px] shadow">
              <InputGroupInput
                placeholder="Tìm kiếm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton variant="ghost" size="icon-sm">
                  <SearchIcon />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>

          <TabsContent value="ship-to" className="flex flex-col">
            <ShipToTab clientGroupId={id} searchQuery={searchQuery} />
          </TabsContent>

          <TabsContent value="product" className="flex flex-col">
            <ProductTab clientGroupId={id} searchQuery={searchQuery} />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
