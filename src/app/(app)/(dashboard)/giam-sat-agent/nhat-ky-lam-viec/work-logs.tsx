"use client";

import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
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
import { agentWorkLogs } from "@/lib/mock_data/mock_agent_monitor";

export default function AgentWorkLogsPage() {
  const router = useRouter();

  return (
    <div className="flex flex-1 flex-col rounded-t-xl bg-background">
      <SitebarHeader showTrigger={false}>
        <div className="grid w-full grid-cols-1 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-xl font-medium">Nhat ky lam viec cua Agent</h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-full bg-muted text-muted-foreground hover:bg-muted">
                Hom nay
              </Badge>
              <Button size="sm" variant="ghost" className="font-medium text-foreground">
                07 thang 11 - 07 thang 11
                <ChevronDown />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm">
              Order ID
              <ChevronDown />
            </Button>
            <Button variant="outline" size="sm">
              Nhom Zalo
              <ChevronDown />
            </Button>
          </div>
        </div>
      </SitebarHeader>

      <Table>
        <TableHeader className="bg-sidebar">
          <TableRow>
            <TableHead className="w-16 text-center">STT</TableHead>
            <TableHead>Ten Agent</TableHead>
            <TableHead>Ten khach hang</TableHead>
            <TableHead>Nhom Zalo</TableHead>
            <TableHead>Ngay tao</TableHead>
            <TableHead>Order ID</TableHead>
            <TableHead className="min-w-[220px]">Noi dung yeu cau</TableHead>
            <TableHead className="min-w-[260px]">Noi dung phan hoi</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {agentWorkLogs.map((log, index) => (
            <TableRow
              key={log.id}
              className="cursor-pointer hover:bg-muted/40"
              onClick={() =>
                router.push(`/giam-sat-agent/nhat-ky-lam-viec/${log.id}`)
              }
            >
              <TableCell className="text-center">{index + 1}</TableCell>
              <TableCell className="break-all">{log.agentEmail}</TableCell>
              <TableCell>{log.customerName}</TableCell>
              <TableCell>{log.zaloGroup}</TableCell>
              <TableCell>{log.createdAt}</TableCell>
              <TableCell>{log.orderCode}</TableCell>
              <TableCell>
                <div className="line-clamp-3 max-w-[240px]">{log.requestContent}</div>
              </TableCell>
              <TableCell>
                <div className="line-clamp-4 max-w-[320px] whitespace-pre-line">
                  {log.responseContent}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
