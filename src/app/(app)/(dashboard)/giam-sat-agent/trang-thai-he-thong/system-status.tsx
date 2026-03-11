"use client";

import { useRouter } from "next/navigation";
import { ChevronDown, CircleAlert, CircleCheck, CircleX } from "lucide-react";
import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { agentSystemRows, type AgentConnectionStatus, type AgentRuntimeStatus } from "@/lib/mock_data/mock_agent_monitor";

const runtimeStatusText: Record<AgentRuntimeStatus, string> = {
  running: "Dang chay",
  scanning: "Dang quet du lieu",
  error: "Loi",
  paused: "Tam dung",
};

const runtimeStatusClass: Record<AgentRuntimeStatus, string> = {
  running: "bg-green-100 text-green-800 hover:bg-green-100",
  scanning: "bg-blue-100 text-blue-800 hover:bg-blue-100",
  error: "bg-red-100 text-red-800 hover:bg-red-100",
  paused: "bg-gray-200 text-gray-700 hover:bg-gray-200",
};

const connectionText: Record<AgentConnectionStatus, string> = {
  connected: "Con dang nhap",
  disconnected: "Zalo bi dang xuat",
  unknown: "Khong xac dinh",
};

const connectionIcon: Record<AgentConnectionStatus, React.ReactNode> = {
  connected: <CircleCheck className="size-4 text-green-700" />,
  disconnected: <CircleX className="size-4 text-red-700" />,
  unknown: <CircleAlert className="size-4 text-amber-700" />,
};

export default function SystemStatusPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col flex-1 rounded-t-xl bg-background">
      <SitebarHeader showTrigger={false}>
        <div className="grid w-full grid-cols-1 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-xl font-medium">Trang thai he thong</h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-full bg-muted text-muted-foreground hover:bg-muted">
                7 ngay truoc
              </Badge>
              <Button size="sm" variant="ghost" className="font-medium text-foreground">
                30 thang 10 - 05 thang 11
                <ChevronDown />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              Trang thai
              <ChevronDown />
            </Button>
          </div>
        </div>
      </SitebarHeader>

      <Table>
        <TableHeader className="bg-sidebar">
          <TableRow>
            <TableHead className="w-16 text-center">STT</TableHead>
            <TableHead>Ten</TableHead>
            <TableHead>Nhom Zalo</TableHead>
            <TableHead>Trang thai</TableHead>
            <TableHead>Thoi gian hoat dong</TableHead>
            <TableHead>Lan quet du lieu gan nhat</TableHead>
            <TableHead>Loi gan nhat</TableHead>
            <TableHead>Ket noi voi Zalo</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {agentSystemRows.map((agent, index) => (
            <TableRow
              key={agent.id}
              className="cursor-pointer hover:bg-muted/40"
              onClick={() => router.push(`/giam-sat-agent/trang-thai-he-thong/${agent.id}`)}
            >
              <TableCell className="text-center">{index + 1}</TableCell>
              <TableCell>{agent.name}</TableCell>
              <TableCell>{agent.zaloGroup}</TableCell>
              <TableCell>
                <Badge className={runtimeStatusClass[agent.runtimeStatus]}>
                  {runtimeStatusText[agent.runtimeStatus]}
                </Badge>
              </TableCell>
              <TableCell>{agent.activeDuration}</TableCell>
              <TableCell>{agent.lastScan}</TableCell>
              <TableCell>{agent.latestError}</TableCell>
              <TableCell>
                <div className="flex items-center gap-1.5">
                  {connectionIcon[agent.connectionStatus]}
                  <span>{connectionText[agent.connectionStatus]}</span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="p-4 text-sm text-muted-foreground">
        Chon mot dong de xem chi tiet agent.
      </div>
    </div>
  );
}
