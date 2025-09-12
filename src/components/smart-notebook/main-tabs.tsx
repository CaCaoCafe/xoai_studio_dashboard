"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SmartNotebookTab } from "./smart-notebook-tab";
import { SharedWithMe } from "./shared-with-me-tab";
import { DepartmentNotebookTab } from "./department-notebook-tab";

const tabs = [
  {
    value: "main",
    label: "Sổ tay thông minh",
  },
  {
    value: "share",
    label: "Chia sẻ với tôi",
  },
  {
    value: "office",
    label: "Sổ tay của phòng ban",
  },
];

export function MainTabs() {
  return (
    <div
      className="w-full justify-center items-center py-12 px-10 flex-1"
      style={{
        backgroundImage: "url('/images/trong-dong.png')",
        backgroundSize: "contain",
        backgroundAttachment: "fixed",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Tabs defaultValue="main" className="w-full">
        <div className="w-full flex items-center md:justify-center overflow-x-auto p-1">
          <TabsList className="h-auto p-0 rounded-full bg-[#F7F7F7]">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="py-3 px-6 text-base font-normal lg:min-w-[270px] rounded-full data-[state=active]:shadow-none data-[state=active]:bg-[#FFD3C2]"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="main" className="w-full justify-items-center">
          <SmartNotebookTab />
        </TabsContent>

        <TabsContent value="share" className="mt-6 w-full justify-items-center">
          <SharedWithMe />
        </TabsContent>

        <TabsContent
          value="office"
          className="mt-6 w-full justify-items-center"
        >
          <DepartmentNotebookTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
