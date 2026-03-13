"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import { Icons } from "@/components/icons";
import { getErrorMessage } from "@/lib/error-message";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Agent, getAgents } from "@/lib/data/agent";
import {
  agentStatusClass,
  formatAgentStatus,
} from "@/lib/agent-status";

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

function formatZaloGroups(names?: string[]) {
  if (!names || names.length === 0) return "-";
  return names.join(", ");
}

export default function SystemStatusPage() {
  const router = useRouter();
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "disconnected">("all");
  const page = 1;
  const size = 10;

  const { data, error, isLoading } = useSWR(
    ["agents-system-status", page, size, statusFilter],
    ([, currentPage, currentSize, currentStatus]) =>
      getAgents(currentPage, currentSize, {
        status: currentStatus === "all" ? undefined : currentStatus,
      }),
    {
      shouldRetryOnError: false,
    }
  );

  const renderTableBody = () => {
    if (isLoading) {
      return (
        <TableRow className="hover:bg-background">
          <TableCell
            colSpan={7}
            className="text-center py-6 text-muted-foreground hover:bg-background"
          >
            <div className="flex items-center justify-center gap-2 w-full">
              <Spinner />
              Dang tai du lieu...
            </div>
          </TableCell>
        </TableRow>
      );
    }

    if (error) {
      return (
        <TableRow className="hover:bg-background">
          <TableCell
            colSpan={7}
            className="text-center py-6 text-red-500 hover:bg-background"
          >
            {getErrorMessage(
              (error as any)?.response?.data?.detail ||
                "Co loi xay ra, vui long thu lai."
            )}
          </TableCell>
        </TableRow>
      );
    }

    if (!data?.items?.length) {
      return (
        <TableRow className="hover:bg-background">
          <TableCell
            colSpan={7}
            className="text-center p-4 hover:bg-background"
          >
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <Icons.empty />
              <span>Không có dữ liệu</span>
            </div>
          </TableCell>
        </TableRow>
      );
    }

    return data.items.map((agent: Agent, index: number) => {
      const status = agent.status || "";
      return (
        <TableRow
          key={agent.id}
          className="cursor-pointer hover:bg-muted/40"
          onClick={() =>
            router.push(`/giam-sat-agent/trang-thai-he-thong/${agent.id}`)
          }
        >
          <TableCell className="text-center">{index + 1}</TableCell>
          <TableCell>{agent.name || "-"}</TableCell>
          <TableCell>{formatZaloGroups(agent.client_group_names)}</TableCell>
          <TableCell>
            <Badge className={agentStatusClass[status] || "bg-muted text-muted-foreground hover:bg-muted"}>
              {formatAgentStatus(agent.status)}
            </Badge>
          </TableCell>
          <TableCell>{formatDateTime(agent.start_time)}</TableCell>
          <TableCell>{formatDateTime(agent.updated_at)}</TableCell>
          <TableCell>{agent.error_value || "-"}</TableCell>
        </TableRow>
      );
    });
  };

  return (
    <div className="flex flex-col flex-1 rounded-t-xl bg-background">
      <SitebarHeader showTrigger={false}>
        <div className="grid w-full grid-cols-1 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-xl font-medium">Trạng thái hệ thống</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Select
              value={statusFilter}
              onValueChange={(value: "all" | "active" | "disconnected") =>
                setStatusFilter(value)
              }
            >
              <SelectTrigger className="h-9">
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Trạng thái</SelectItem>
                <SelectItem value="active">Đang hoạt động</SelectItem>
                <SelectItem value="disconnected">Ngừng hoạt động</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </SitebarHeader>

      <Table>
        <TableHeader className="bg-sidebar">
          <TableRow>
            <TableHead className="w-16 text-center">STT</TableHead>
            <TableHead>Tên Agent</TableHead>
            <TableHead>Nhóm Zalo</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Thời gian hoạt động</TableHead>
            <TableHead>lần quét dữ liệu gần nhất</TableHead>
            <TableHead>lỗi gần nhất</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {renderTableBody()}
        </TableBody>
      </Table>
    </div>
  );
}
