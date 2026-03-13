"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import useSWR from "swr";
import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/lib/error-message";
import { Agent, getAgentById } from "@/lib/data/agent";
import {
  agentStatusClass,
  formatAgentStatus,
} from "@/lib/agent-status";

interface AgentStatusDetailPageProps {
  agentId: string;
}

function displayValue(value?: string | null) {
  if (!value) return "-";
  return value;
}

function formatDateTime(value?: string | null) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("vi-VN", {
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatGroupNames(names?: string[]) {
  if (!names || names.length === 0) return "-";
  return names.join(", ");
}

export default function AgentStatusDetailPage({ agentId }: AgentStatusDetailPageProps) {
  const { data: agent, error, isLoading } = useSWR(
    ["agent-detail", agentId],
    ([, id]) => getAgentById(id),
    {
      shouldRetryOnError: false,
    }
  );

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center rounded-t-xl bg-background p-6">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Spinner />
          Dang tai du lieu...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-1 items-center justify-center rounded-t-xl bg-background p-6 text-red-500">
        {getErrorMessage(
          (error as any)?.response?.data?.detail ||
            "Co loi xay ra, vui long thu lai."
        )}
      </div>
    );
  }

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
          <h1 className="text-3xl leading-none">{displayValue(agent.name)}</h1>
          <Badge
            className={
              agentStatusClass[agent.status] ||
              "bg-muted text-muted-foreground hover:bg-muted"
            }
          >
            {formatAgentStatus(agent.status)}
          </Badge>
        </div>
      </SitebarHeader>

      <div className="grid grid-cols-1 gap-4 p-4">
        <Card className="p-3">
          <div className="grid grid-cols-2 gap-y-3 text-sm">
            <span>Tên Agent</span>
            <span className="text-right">{displayValue(agent.name)}</span>

            <span>IP</span>
            <span className="text-right">{displayValue(agent.ip)}</span>

            <span>Nhóm Zalo</span>
            <span className="text-right">{formatGroupNames(agent.client_group_names)}</span>

            <span>Trạng thái</span>
            <span className="text-right">{formatAgentStatus(agent.status)}</span>

            <span>Thời gian hoạt động</span>
            <span className="text-right">{formatDateTime(agent.start_time)}</span>

            <span>Lần quét dữ liệu gần nhất</span>
            <span className="text-right">{formatDateTime(agent.updated_at)}</span>

            <span>Lỗi gần nhất</span>
            <span className="text-right text-red-700">{displayValue(agent.error_value)}</span>

            <span>Ngày tạo</span>
            <span className="text-right">{formatDateTime(agent.created_at)}</span>

          </div>
        </Card>
      </div>
    </div>
  );
}
