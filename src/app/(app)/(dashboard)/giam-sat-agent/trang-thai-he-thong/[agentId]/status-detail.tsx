"use client";

import Link from "next/link";
import { ChevronLeft, ChevronUp, CircleX } from "lucide-react";
import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getAgentById } from "@/lib/mock_data/mock_agent_monitor";

interface AgentStatusDetailPageProps {
  agentId: string;
}

export default function AgentStatusDetailPage({ agentId }: AgentStatusDetailPageProps) {
  const agent = getAgentById(agentId);

  if (!agent) {
    return (
      <div className="flex flex-1 items-center justify-center rounded-t-xl bg-background p-6">
        Khong tim thay du lieu agent.
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col rounded-t-xl bg-background">
      <SitebarHeader showTrigger={false}>
        <div className="flex w-full items-center gap-2">
          <SidebarTrigger />
          <Link href="/giam-sat-agent/trang-thai-he-thong" className="rounded-md p-1 hover:bg-muted">
            <ChevronLeft className="size-5" />
          </Link>
          <h1 className="text-3xl leading-none">{agent.name}</h1>
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Loi</Badge>
        </div>
      </SitebarHeader>

      <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-2">
        <Card className="p-3">
          <div className="grid grid-cols-2 gap-y-3 text-sm">
            <span>Tien do</span>
            <span className="text-right">{agent.progressPercent}%</span>

            <span>Thoi gian hoat dong</span>
            <span className="text-right">{agent.activeDuration}</span>

            <span>Lan khoi dong gan nhat</span>
            <span className="text-right">{agent.lastBoot}</span>

            <span>Lan quet gan nhat</span>
            <span className="text-right">{agent.lastScan}</span>

            <span>Loi gan nhat</span>
            <span className="text-right text-red-700">{agent.latestError}</span>

            <span>Ket noi voi Zalo</span>
            <span className="flex items-center justify-end gap-1 text-red-700">
              <CircleX className="size-4" />
              Zalo bi dang xuat
            </span>
          </div>
        </Card>

        <Card className="p-3">
          <div className="grid grid-cols-2 gap-y-3 text-sm">
            <span>So don da xu ly</span>
            <span className="text-right">{agent.processedOrders}</span>

            <span>So tin nhan da doc</span>
            <span className="text-right">{agent.readMessages}</span>
          </div>

          <div className="mt-4 rounded-lg bg-muted/60 p-3">
            <div className="flex items-center justify-between text-primary">
              <span className="font-medium">{agent.missingDataTitle || "Khong co du lieu thieu"}</span>
              <ChevronUp className="size-4" />
            </div>

            <div className="mt-3 rounded-lg border bg-background p-3 text-sm">
              <p className="mb-2 font-medium">Nhom Zalo: {agent.zaloGroup}</p>
              <ul className="list-disc space-y-1 pl-5">
                {(agent.missingDataItems || []).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
