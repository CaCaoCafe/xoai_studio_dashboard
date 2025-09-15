"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";

export default function PublicDocs() {
  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Danh sách văn bản công khai</h1>
          <Button className="rounded-full">Thêm văn bản</Button>
        </div>
      </SitebarHeader>
    </>
  );
}
