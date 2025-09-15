import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";

export default function Page() {
  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Quản lý người dùng</h1>
          <Button className="rounded-full">Thêm người dùng</Button>
        </div>
      </SitebarHeader>
    </>
  );
}
