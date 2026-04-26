import axiosInstance from "../axios";

export type AgentStatus = string;

export type Agent = {
  id: string;
  name: string;
  ip: string;
  status: AgentStatus;
  start_time: string;
  error_value: string | null;
  created_at: string;
  updated_at: string;
  client_group_names?: string[];
};

export type AgentListResponse = {
  items: Agent[];
  total: number;
  page: number;
  size: number;
};

export type AgentCreatePayload = {
  name: string;
  ip: string;
  status: AgentStatus;
  start_time?: string;
  error_value?: string | null;
};

export type AgentUpdatePayload = {
  name?: string;
  ip?: string;
  status?: AgentStatus;
  start_time?: string;
  error_value?: string | null;
};

export type AgentListParams = {
  q?: string;
  status?: AgentStatus;
};

export async function getAgents(
  page: number = 1,
  size: number = 10,
  params: AgentListParams = {}
): Promise<AgentListResponse> {
  const res = await axiosInstance.get(`/agents/`, {
    params: {
      page,
      size,
      ...params,
    },
  });
  return res.data;
}

export async function getAgentById(agentId: string): Promise<Agent> {
  const res = await axiosInstance.get(`/agents/${agentId}`);
  return res.data;
}

export async function createAgent(payload: AgentCreatePayload): Promise<Agent> {
  const res = await axiosInstance.post(`/agents/`, payload);
  return res.data;
}

export async function updateAgent(
  agentId: string,
  payload: AgentUpdatePayload
): Promise<Agent> {
  const res = await axiosInstance.put(`/agents/${agentId}`, payload);
  return res.data;
}

export async function deleteAgent(agentId: string) {
  const res = await axiosInstance.delete(`/agents/${agentId}`);
  return res.data;
}
