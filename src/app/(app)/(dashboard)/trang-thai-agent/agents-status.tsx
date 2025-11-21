"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import {
  CircleCheckIcon,
  CirclePauseIcon,
  CircleXIcon,
  LayoutGridIcon,
  TextAlignJustifyIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type AgentStatus = "active" | "paused" | "error";

interface Agent {
  id: string;
  name: string;
  username: string;
  status: AgentStatus;
  lastActive: string;
}

const mockAgents: Agent[] = [
  {
    id: "1",
    name: "Hoàng Anh",
    username: "hoang.anh",
    status: "active",
    lastActive: "--",
  },
  {
    id: "2",
    name: "Minh Nguyễn",
    username: "minh.nguyen",
    status: "active",
    lastActive: "--",
  },
  {
    id: "3",
    name: "Trần Lan",
    username: "tran.lan",
    status: "paused",
    lastActive: "03 phút trước",
  },
  {
    id: "4",
    name: "Phạm Hương",
    username: "pham.huong",
    status: "error",
    lastActive: "18 phút trước",
  },
  {
    id: "5",
    name: "Nguyễn Công",
    username: "nguyen.cong",
    status: "paused",
    lastActive: "01 phút trước",
  },
  {
    id: "6",
    name: "Phạm Lan",
    username: "pham.lan",
    status: "paused",
    lastActive: "05 phút trước",
  },
  {
    id: "7",
    name: "Văn Nguyễn",
    username: "van.nguyen",
    status: "paused",
    lastActive: "08 phút trước",
  },
];

const getStatusIcon = (status: AgentStatus) => {
  switch (status) {
    case "active":
      return <CircleCheckIcon className="size-5 text-green-500" />;
    case "paused":
      return <CirclePauseIcon className="size-5 text-yellow-500" />;
    case "error":
      return <CircleXIcon className="size-5 text-red-500" />;
  }
};

const getStatusText = (status: AgentStatus) => {
  switch (status) {
    case "active":
      return "Đang hoạt động";
    case "paused":
      return "Đang tạm dừng";
    case "error":
      return "Gặp sự cố";
  }
};

const getStatusColor = (status: AgentStatus) => {
  switch (status) {
    case "active":
      return "bg-green-500";
    case "paused":
      return "bg-yellow-500";
    case "error":
      return "bg-red-500";
  }
};

export default function AgentsStatusPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="p-4 md:ml-4 md:rounded-xl bg-background flex-1">
      <div className="flex items-center gap-2 justify-between">
        <h1 className="text-[22px]">Trạng thái của Agent</h1>
        <ToggleGroup
          type="single"
          value={viewMode}
          onValueChange={(value) =>
            value && setViewMode(value as "grid" | "list")
          }
          className="ring-1 ring-accent-foreground/25"
        >
          <ToggleGroupItem
            value="list"
            className="px-6 data-[state=on]:bg-[#FFB97A]"
          >
            <TextAlignJustifyIcon className="size-5" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="grid"
            className="px-6 data-[state=on]:bg-[#FFB97A]"
          >
            <LayoutGridIcon className="size-5" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="flex flex-wrap mt-4 gap-4">
        <Badge variant="secondary" className="text-sm bg-transparent p-0 gap-1">
          <CircleCheckIcon className="text-green-500 size-5!" />
          Đang hoạt động
        </Badge>

        <Badge variant="secondary" className="text-sm bg-transparent p-0 gap-1">
          <CirclePauseIcon className="text-yellow-500 size-5!" />
          Đang tạm dừng
        </Badge>

        <Badge variant="secondary" className="text-sm bg-transparent p-0 gap-1">
          <CircleXIcon className="text-red-500 size-5!" />
          Gặp sự cố
        </Badge>
      </div>

      <div
        className={cn(
          "mt-6 border grid rounded-lg overflow-hidden",
          viewMode === "grid"
            ? "grid-cols-1 md:grid-cols-2 gap-0"
            : "grid-cols-1 space-y-0"
        )}
      >
        {mockAgents.map((agent, index) => (
          <div
            key={agent.id}
            className={cn(
              "p-4 flex flex-col md:flex-row md:items-center justify-between hover:bg-accent/50 transition-colors",
              index !== mockAgents.length - 1 && "border-b",
              viewMode === "grid" && index % 2 === 0 && "border-r"
            )}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="size-10 rounded-full bg-secondary flex items-center justify-center">
                  <AvatarImage src="/images/support_agent.svg" className="size-7"/>
                  <AvatarFallback className="bg-muted">
                    {agent.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={cn(
                    "absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-background",
                    getStatusColor(agent.status)
                  )}
                />
                <div
                  className={cn(
                    "absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-background animate-ping",
                    getStatusColor(agent.status)
                  )}
                />
              </div>
              <div>
                <p className="font-medium">{agent.username}</p>
                <p className="text-sm text-muted-foreground">
                  {getStatusText(agent.status)}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              {getStatusIcon(agent.status)}
              <p className="text-sm text-muted-foreground">
                Hoạt động lần cuối: {agent.lastActive}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
