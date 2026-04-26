import { AxiosError } from "axios";
import axiosInstance from "../axios";

export const CHAT_INTEREST_STATUS_VALUES = [
  "new",
  "not_interested",
  "highly_interested",
  "confirmed",
] as const;

export type ChatInterestStatus = (typeof CHAT_INTEREST_STATUS_VALUES)[number];
export type ChatSenderType = "user" | "system";

export type ChatMessage = {
  id: string;
  sender_type: ChatSenderType;
  sender_name: string;
  content: string;
  created_at: string;
};

export type ChatConversationSummary = {
  id: string;
  ten_khach_hang: string;
  ten_kenh: string | null;
  trang_thai_quan_tam: ChatInterestStatus;
  thoi_diem_tin_nhan_cuoi: string;
  tom_tat_hoi_thoai: string;
  tong_so_tin_nhan: number;
  created_at: string;
  updated_at: string;
};

export type ChatConversationDetail = ChatConversationSummary & {
  conversation_started_at: string;
  tags: string[];
  messages: ChatMessage[];
};

export type ChatHistoryListParams = {
  keyword?: string;
  status?: ChatInterestStatus | "all";
};

export type ChatHistoryListResponse = {
  items: ChatConversationSummary[];
  total: number;
  page: number;
  size: number;
};

type ApiConversationBase = {
  id: string;
  created_at: string;
  updated_at: string;
  channel: string | null;
  customer_name: string | null;
  customer_id: string | null;
  status: string | null;
  summaries: unknown;
};

type ApiConversationListItem = ApiConversationBase & {
  message_count: number;
};

type ApiConversationListResponse = {
  items: ApiConversationListItem[];
  total: number;
  page: number;
  size: number;
};

type ApiConversationDetailResponse = {
  conversation: ApiConversationBase | null;
  messages: ApiConversationMessage[] | null;
  conversation_states: unknown[];
};

type ApiConversationMessage = {
  id: string;
  role: string;
  content: string;
  created_at: string;
};

const statusLabelMap: Record<ChatInterestStatus, string> = {
  new: "Mới",
  not_interested: "Không quan tâm",
  highly_interested: "Quan tâm cao",
  confirmed: "Đã xác nhận",
};

const statusBadgeMap: Record<ChatInterestStatus, string> = {
  new: "bg-sky-100 text-sky-700",
  not_interested: "bg-zinc-200 text-zinc-700",
  highly_interested: "bg-purple-100 text-purple-700",
  confirmed: "bg-emerald-100 text-emerald-700",
};

const fallbackSummary = "-";

const isChatInterestStatus = (status: string | null | undefined): status is ChatInterestStatus => {
  return CHAT_INTEREST_STATUS_VALUES.includes(status as ChatInterestStatus);
};

const toChatInterestStatus = (status: string | null | undefined): ChatInterestStatus => {
  if (isChatInterestStatus(status)) {
    return status;
  }
  return "new";
};

const toSummaryText = (summaries: unknown): string => {
  if (typeof summaries === "string" && summaries.trim().length > 0) {
    return summaries.trim();
  }
  return fallbackSummary;
};

const toCustomerName = (
  customerName: string | null | undefined,
  customerId: string | null | undefined
): string => {
  if (typeof customerName === "string" && customerName.trim().length > 0) {
    return customerName.trim();
  }
  if (typeof customerId === "string" && customerId.trim().length > 0) {
    return customerId.trim();
  }
  return "Khách hàng chưa xác định";
};

const toChannelName = (channel: string | null | undefined): string | null => {
  if (typeof channel === "string" && channel.trim().length > 0) {
    return channel.trim();
  }
  return null;
};

const mapListItemToSummary = (conversation: ApiConversationListItem): ChatConversationSummary => {
  return {
    id: conversation.id,
    ten_khach_hang: toCustomerName(conversation.customer_name, conversation.customer_id),
    ten_kenh: toChannelName(conversation.channel),
    trang_thai_quan_tam: toChatInterestStatus(conversation.status),
    thoi_diem_tin_nhan_cuoi: conversation.updated_at,
    tom_tat_hoi_thoai: toSummaryText(conversation.summaries),
    tong_so_tin_nhan: conversation.message_count ?? 0,
    created_at: conversation.created_at,
    updated_at: conversation.updated_at,
  };
};

const mapApiMessage = (message: ApiConversationMessage): ChatMessage => {
  const senderType: ChatSenderType = message.role === "user" ? "user" : "system";
  return {
    id: message.id,
    sender_type: senderType,
    sender_name: senderType === "user" ? "Khách hàng" : "Agent",
    content: message.content ?? "",
    created_at: message.created_at,
  };
};

const mapDetailResponse = (
  response: ApiConversationDetailResponse
): ChatConversationDetail | null => {
  if (!response.conversation) {
    return null;
  }

  const conversation = response.conversation;
  const messages = Array.isArray(response.messages)
    ? response.messages.map(mapApiMessage)
    : [];

  return {
    id: conversation.id,
    ten_khach_hang: toCustomerName(conversation.customer_name, conversation.customer_id),
    ten_kenh: toChannelName(conversation.channel),
    trang_thai_quan_tam: toChatInterestStatus(conversation.status),
    thoi_diem_tin_nhan_cuoi: conversation.updated_at,
    tom_tat_hoi_thoai: toSummaryText(conversation.summaries),
    tong_so_tin_nhan: messages.length,
    created_at: conversation.created_at,
    updated_at: conversation.updated_at,
    conversation_started_at: conversation.created_at,
    tags: [],
    messages,
  };
};

export function getChatInterestStatusLabel(status: ChatInterestStatus): string {
  return statusLabelMap[status];
}

export function getChatInterestStatusBadgeClass(status: ChatInterestStatus): string {
  return statusBadgeMap[status];
}

export async function getChatHistoryList(
  page: number = 1,
  size: number = 10,
  params: ChatHistoryListParams = {}
): Promise<ChatHistoryListResponse> {
  const queryParams: Record<string, string | number> = {
    page,
    size,
  };

  const keyword = params.keyword?.trim();
  if (keyword) {
    queryParams.keyword = keyword;
  }

  if (params.status && params.status !== "all") {
    queryParams.status = params.status;
  }

  const res = await axiosInstance.get<ApiConversationListResponse>("/conversations/", {
    params: queryParams,
  });

  const payload = res.data;

  return {
    items: Array.isArray(payload.items) ? payload.items.map(mapListItemToSummary) : [],
    total: payload.total ?? 0,
    page: payload.page ?? page,
    size: payload.size ?? size,
  };
}

export async function getChatHistoryById(
  conversationId: string
): Promise<ChatConversationDetail | null> {
  try {
    const res = await axiosInstance.get<ApiConversationDetailResponse>(
      `/conversations/${conversationId}`,
      {
        params: {
          include_inactive: true,
        },
      }
    );
    return mapDetailResponse(res.data);
  } catch (error) {
    const axiosError = error as AxiosError;
    if (axiosError.response?.status === 404) {
      return null;
    }
    throw error;
  }
}
