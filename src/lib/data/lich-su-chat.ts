import { MOCK_CHAT_HISTORY_DETAILS } from "@/lib/mock_data/mock-chat-history";

export const CHAT_INTEREST_STATUS_VALUES = [
  "moi",
  "dang-tu-van",
  "quan-tam-cao",
  "da-chot",
  "khong-quan-tam",
] as const;

export type ChatInterestStatus = (typeof CHAT_INTEREST_STATUS_VALUES)[number];
export type ChatSenderType = "user" | "system" | "agent";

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
  so_dien_thoai: string | null;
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
  q?: string;
  trang_thai_quan_tam?: ChatInterestStatus | "all";
};

export type ChatHistoryListResponse = {
  items: ChatConversationSummary[];
  total: number;
  page: number;
  size: number;
};

const MOCK_LATENCY_MS = 200;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const statusLabelMap: Record<ChatInterestStatus, string> = {
  moi: "Mới",
  "dang-tu-van": "Đang tư vấn",
  "quan-tam-cao": "Quan tâm cao",
  "da-chot": "Đã chốt",
  "khong-quan-tam": "Không quan tâm",
};

const statusBadgeMap: Record<ChatInterestStatus, string> = {
  moi: "bg-sky-100 text-sky-700",
  "dang-tu-van": "bg-amber-100 text-amber-700",
  "quan-tam-cao": "bg-purple-100 text-purple-700",
  "da-chot": "bg-emerald-100 text-emerald-700",
  "khong-quan-tam": "bg-zinc-200 text-zinc-700",
};

const normalizeText = (value: string | null | undefined) =>
  (value ?? "").toLowerCase().normalize("NFC");

const getLastMessageAt = (messages: ChatMessage[]) => {
  if (messages.length === 0) return new Date(0).toISOString();
  return [...messages]
    .sort(
      (a, b) =>
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    )
    .at(-1)?.created_at as string;
};

const toSummary = (conversation: ChatConversationDetail): ChatConversationSummary => ({
  id: conversation.id,
  ten_khach_hang: conversation.ten_khach_hang,
  so_dien_thoai: conversation.so_dien_thoai,
  trang_thai_quan_tam: conversation.trang_thai_quan_tam,
  thoi_diem_tin_nhan_cuoi: getLastMessageAt(conversation.messages),
  tom_tat_hoi_thoai: conversation.tom_tat_hoi_thoai,
  tong_so_tin_nhan: conversation.messages.length,
  created_at: conversation.created_at,
  updated_at: conversation.updated_at,
});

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
  await wait(MOCK_LATENCY_MS);

  const query = normalizeText(params.q);

  let filtered = MOCK_CHAT_HISTORY_DETAILS.filter((conversation) => {
    if (
      params.trang_thai_quan_tam &&
      params.trang_thai_quan_tam !== "all" &&
      conversation.trang_thai_quan_tam !== params.trang_thai_quan_tam
    ) {
      return false;
    }

    if (!query) return true;

    const searchableFields = [
      conversation.ten_khach_hang,
      conversation.so_dien_thoai,
      conversation.tom_tat_hoi_thoai,
      ...conversation.messages.map((message) => message.content),
    ];

    return searchableFields.some((field) => normalizeText(field).includes(query));
  });

  filtered = filtered.sort(
    (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
  );

  const total = filtered.length;
  const start = Math.max(0, (page - 1) * size);
  const end = start + size;

  return {
    items: filtered.slice(start, end).map(toSummary),
    total,
    page,
    size,
  };
}

export async function getChatHistoryById(
  conversationId: string
): Promise<ChatConversationDetail | null> {
  await wait(MOCK_LATENCY_MS);
  return (
    MOCK_CHAT_HISTORY_DETAILS.find((conversation) => conversation.id === conversationId) ??
    null
  );
}
