export const agentStatusText: Record<string, string> = {
  active: "Hoạt động",
  connected: "Đang kết nối",
  disconnected: "Mất kết nối",
  running: "Đang chạy",
  scanning: "Đang quét dữ liệu",
  error: "Lỗi",
  paused: "Tạm dừng",
};

export const agentStatusClass: Record<string, string> = {
  active: "bg-green-100 text-green-800 hover:bg-green-100",
  connected: "bg-green-100 text-green-800 hover:bg-green-100",
  disconnected: "bg-red-100 text-red-800 hover:bg-red-100",
  running: "bg-green-100 text-green-800 hover:bg-green-100",
  scanning: "bg-blue-100 text-blue-800 hover:bg-blue-100",
  error: "bg-red-100 text-red-800 hover:bg-red-100",
  paused: "bg-gray-200 text-gray-700 hover:bg-gray-200",
};

export function formatAgentStatus(value?: string | null) {
  if (!value) return "-";
  return agentStatusText[value] || value;
}
