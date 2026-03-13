"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft } from "lucide-react";
import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Card } from "@/components/ui/card";
import { getAgentLogById } from "@/lib/mock_data/mock_agent_monitor";

interface AgentLogDetailPageProps {
  logId: string;
}

const steps = [
  "Buoc 1: Phan tich y dinh",
  "Buoc 2: Phan tich thong tin",
  "Buoc 3: Kiem tra kho",
  "Buoc 4: Phan hoi",
];

export default function AgentLogDetailPage({ logId }: AgentLogDetailPageProps) {
  const log = getAgentLogById(logId);

  if (!log) {
    return (
      <div className="flex flex-1 items-center justify-center rounded-t-xl bg-background p-6">
        Khong tim thay du lieu nhat ky.
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col rounded-t-xl bg-background">
      <SitebarHeader showTrigger={false}>
        <div className="flex w-full items-center gap-2">
          <SidebarTrigger />
          <Link href="/giam-sat-agent/nhat-ky-lam-viec" className="rounded-md p-1 hover:bg-muted">
            <ChevronLeft className="size-5" />
          </Link>
          <h1 className="text-3xl leading-none">{log.id}</h1>
        </div>
      </SitebarHeader>

      <div className="space-y-4 p-4">
        <Card className="space-y-4 p-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="grid gap-1 text-sm">
              <p>
                <span className="text-muted-foreground">Ten khach hang:</span> {log.customerName}
              </p>
              <p>
                <span className="text-muted-foreground">Nhom Zalo:</span> {log.zaloGroup}
              </p>
              <p>
                <span className="text-muted-foreground">Agent thuc hien:</span> {log.agentEmail}
              </p>
            </div>

            <div className="grid gap-1 text-sm md:text-right">
              <p>
                <span className="text-muted-foreground">Ma don hang:</span> {log.orderCode}
              </p>
              <p>
                <span className="text-muted-foreground">Ngay tao:</span> {log.createdAt}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-[1fr_auto_1fr]">
            <div className="space-y-2">
              <p className="font-medium">Noi dung yeu cau</p>
              <div className="rounded-md border bg-muted/50 p-3 text-sm">{log.requestContent}</div>
            </div>

            <div className="flex h-full items-center justify-center py-2">
              <ArrowRight className="size-6 text-muted-foreground" />
            </div>

            <div className="space-y-2">
              <p className="font-medium">Noi dung phan hoi</p>
              <div className="rounded-md border bg-muted/50 p-3 text-sm whitespace-pre-line">
                {log.responseContent}
              </div>
            </div>
          </div>
        </Card>

        <Card className="space-y-4 p-4">
          <div className="grid grid-cols-1 gap-2 text-sm text-muted-foreground lg:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step}
                className={index === 3 ? "font-medium text-primary" : "font-medium"}
              >
                {step}
              </div>
            ))}
          </div>

          <div className="mx-auto max-w-3xl space-y-4">
            <div className="space-y-2">
              <p className="font-medium text-primary">Noi dung yeu cau</p>
              <div className="rounded-md border bg-muted/50 p-3 text-sm">{log.processingSummary}</div>
            </div>

            <div className="space-y-2">
              <p className="font-medium">Tong hop yeu cau</p>
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {log.extractedFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-medium text-primary">Noi dung phan hoi</p>
              <div className="rounded-md border bg-muted/50 p-3 text-sm">
                {log.responseHighlights.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
