export type AgentConnectionStatus = "connected" | "disconnected" | "unknown";
export type AgentRuntimeStatus = "running" | "scanning" | "error" | "paused";

export interface AgentSystemRow {
  id: string;
  name: string;
  zaloGroup: string;
  runtimeStatus: AgentRuntimeStatus;
  activeDuration: string;
  lastScan: string;
  latestError: string;
  connectionStatus: AgentConnectionStatus;
  progressPercent: number;
  processedOrders: number;
  readMessages: number;
  lastBoot: string;
  missingDataTitle?: string;
  missingDataCount?: number;
  missingDataItems?: string[];
}

export interface AgentWorkLog {
  id: string;
  agentEmail: string;
  customerName: string;
  zaloGroup: string;
  createdAt: string;
  orderCode: string;
  requestContent: string;
  responseContent: string;
  processingSummary: string;
  extractedFacts: string[];
  responseHighlights: string[];
}

export const agentSystemRows: AgentSystemRow[] = [
  {
    id: "agent-01",
    name: "Agent#01",
    zaloGroup: "Khach le 01",
    runtimeStatus: "scanning",
    activeDuration: "1 gio 12 phut",
    lastScan: "Dang xu ly...",
    latestError: "--",
    connectionStatus: "connected",
    progressPercent: 72,
    processedOrders: 18,
    readMessages: 134,
    lastBoot: "08:30 06/11/2025",
  },
  {
    id: "agent-02",
    name: "Agent#02",
    zaloGroup: "Khach le 02",
    runtimeStatus: "running",
    activeDuration: "4 gio 21 phut",
    lastScan: "10:42 06/11/2025",
    latestError: "Khong co loi",
    connectionStatus: "connected",
    progressPercent: 100,
    processedOrders: 29,
    readMessages: 161,
    lastBoot: "06:55 06/11/2025",
  },
  {
    id: "agent-03",
    name: "Agent#03",
    zaloGroup: "Khach le 03",
    runtimeStatus: "error",
    activeDuration: "12 gio 36 phut",
    lastScan: "09:10 06/11/2025",
    latestError: "Zalo bi dang xuat",
    connectionStatus: "disconnected",
    progressPercent: 80,
    processedOrders: 25,
    readMessages: 161,
    lastBoot: "20:15 05/11/2025",
    missingDataTitle: "6 don - thieu ngay giao",
    missingDataCount: 6,
    missingDataItems: [
      "Don #A123 - Nguyen Thi Huong - 2 SP",
      "Don #A124 - Minh Tri - 1 SP",
      "Don #A126 - Lan Anh - 3 SP",
      "Don #S220 - Duc Thinh - 5 SP",
      "Don #S221 - Hong Ngoc - 1 SP",
      "Don #S225 - Le Thanh - 4 SP"
    ],
  },
  {
    id: "agent-04",
    name: "Agent#04",
    zaloGroup: "Khach le 04",
    runtimeStatus: "error",
    activeDuration: "--",
    lastScan: "--",
    latestError: "Mat ket noi Internet",
    connectionStatus: "unknown",
    progressPercent: 0,
    processedOrders: 0,
    readMessages: 0,
    lastBoot: "--",
  },
  {
    id: "agent-05",
    name: "Agent#05",
    zaloGroup: "Khach le 05",
    runtimeStatus: "paused",
    activeDuration: "--",
    lastScan: "--",
    latestError: "Nguoi dung tat thu cong",
    connectionStatus: "connected",
    progressPercent: 0,
    processedOrders: 12,
    readMessages: 48,
    lastBoot: "07:20 05/11/2025",
  },
  {
    id: "agent-06",
    name: "Agent#06",
    zaloGroup: "Khach le 06",
    runtimeStatus: "running",
    activeDuration: "2 gio 12 phut",
    lastScan: "21:55 05/11/2025",
    latestError: "Khong co loi",
    connectionStatus: "connected",
    progressPercent: 100,
    processedOrders: 20,
    readMessages: 95,
    lastBoot: "11:22 05/11/2025",
  },
  {
    id: "agent-07",
    name: "Agent#07",
    zaloGroup: "Khach le 07",
    runtimeStatus: "error",
    activeDuration: "5 gio 44 phut",
    lastScan: "15:22 05/11/2025",
    latestError: "Khong doc duoc dia chi",
    connectionStatus: "connected",
    progressPercent: 57,
    processedOrders: 9,
    readMessages: 88,
    lastBoot: "09:10 05/11/2025",
  },
  {
    id: "agent-08",
    name: "Agent#08",
    zaloGroup: "Khach le 08",
    runtimeStatus: "scanning",
    activeDuration: "35 phut",
    lastScan: "Dang xu ly...",
    latestError: "--",
    connectionStatus: "connected",
    progressPercent: 64,
    processedOrders: 6,
    readMessages: 23,
    lastBoot: "11:30 06/11/2025",
  },
  {
    id: "agent-09",
    name: "Agent#09",
    zaloGroup: "Khach le 09",
    runtimeStatus: "error",
    activeDuration: "--",
    lastScan: "11:02 05/11/2025",
    latestError: "Token Zalo het han",
    connectionStatus: "disconnected",
    progressPercent: 12,
    processedOrders: 2,
    readMessages: 14,
    lastBoot: "10:00 05/11/2025",
  },
  {
    id: "agent-10",
    name: "Agent#10",
    zaloGroup: "Khach le 10",
    runtimeStatus: "running",
    activeDuration: "9 gio 30 phut",
    lastScan: "08:50 05/11/2025",
    latestError: "Khong co loi",
    connectionStatus: "connected",
    progressPercent: 100,
    processedOrders: 31,
    readMessages: 210,
    lastBoot: "23:40 04/11/2025",
  },
];

export const agentWorkLogs: AgentWorkLog[] = [
  {
    id: "LOG00010",
    agentEmail: "hoanganh@gmail.com",
    customerName: "Anh Thang",
    zaloGroup: "Khach le 01",
    createdAt: "10:04 07/11/2025",
    orderCode: "UPDATE_ORDER",
    requestContent: '"Them 5 thung nua nha"',
    responseContent:
      'Anh kiem tra lai don giup em nhe. San pham "25 thung my tom".\nAnh cung cap them giup em\n- Thoi gian nhan hang mong muon\n- Dia chi nhan hang: ten nguoi nhan, so dien thoai, dia chi day du',
    processingSummary:
      'Cho anh dat 25 thung my tom, item: my tom, location: -1, delivery_date: -1, quantity: 25, unit: thung, "bia ha noi" co san 20 san pham. Du cho yeu cau 2.',
    extractedFacts: [
      "Khach dat 25 thung my tom.",
      "Chua co ngay giao, dia chi giao hang.",
      "Kho co du san pham."
    ],
    responseHighlights: [
      "Anh kiem tra lai don giup em nhe. San pham \"25 thung my tom\".",
      "Anh cung cap them giup em",
      "Thoi gian nhan hang mong muon",
      "Dia chi nhan hang: ten nguoi nhan, so dien thoai, dia chi day du"
    ],
  },
  {
    id: "LOG00009",
    agentEmail: "hoanganh@gmail.com",
    customerName: "Anh Thang",
    zaloGroup: "Khach le 01",
    createdAt: "09:25 07/11/2025",
    orderCode: "CREATE_ORDER",
    requestContent: '"Cho anh 152 thung mi tom den dia chi V1 Terra, An Hung em nhe"',
    responseContent:
      'Da em, da ghi nhan don 152 thung mi tom den V1 Terra, An Hung. Anh muon giao hang vao ngay nao a?',
    processingSummary:
      'Don tao moi 152 thung mi tom den V1 Terra, An Hung. Thieu thong tin ngay giao.',
    extractedFacts: [
      "So luong: 152 thung mi tom.",
      "Dia diem giao: V1 Terra, An Hung.",
      "Can bo sung ngay giao."
    ],
    responseHighlights: [
      "Da ghi nhan don 152 thung mi tom.",
      "Can anh xac nhan ngay giao hang."
    ],
  },
  {
    id: "LOG00008",
    agentEmail: "hoanganh@gmail.com",
    customerName: "Anh Thang",
    zaloGroup: "Khach le 01",
    createdAt: "09:56 07/11/2025",
    orderCode: "CREATE_ORDER",
    requestContent: '"Ship cho anh 50 thung nuoc suoi qua 123 Le Duan."',
    responseContent:
      'Da vang, em cho ship 50 thung nuoc suoi qua 123 Le Duan cho anh ngay a.',
    processingSummary:
      'Don tao moi 50 thung nuoc suoi, dia chi 123 Le Duan, du dieu kien xu ly.',
    extractedFacts: [
      "So luong: 50 thung nuoc suoi.",
      "Dia diem: 123 Le Duan.",
      "Khong co loi he thong."
    ],
    responseHighlights: [
      "Da chot don 50 thung nuoc suoi.",
      "Xu ly giao ngay theo yeu cau."
    ],
  },
  {
    id: "LOG00007",
    agentEmail: "hoanganh@gmail.com",
    customerName: "Anh Thang",
    zaloGroup: "Khach le 01",
    createdAt: "09:45 07/11/2025",
    orderCode: "CREATE_ORDER",
    requestContent: '"Em oi, giao cho anh 10 thung bo huc vao ngay mai nhe."',
    responseContent:
      'Da, em ghi nhan 10 thung bo huc giao ngay mai. Anh cho em xin dia chi giao hang cu the a?',
    processingSummary:
      'Don tao moi 10 thung bo huc, da co ngay giao, thieu dia chi nhan hang.',
    extractedFacts: [
      "So luong: 10 thung bo huc.",
      "Ngay giao: ngay mai.",
      "Can bo sung dia chi."
    ],
    responseHighlights: [
      "Da ghi nhan yeu cau giao ngay mai.",
      "Yeu cau bo sung dia chi giao hang."
    ],
  },
  {
    id: "LOG00006",
    agentEmail: "hoanganh@gmail.com",
    customerName: "Nuong Han Quoc Korgi",
    zaloGroup: "Khach le 02",
    createdAt: "09:12 07/11/2025",
    orderCode: "CREATE_ORDER",
    requestContent: '"Giao cho anh vao ngay mai, dia chi nhu cu nhe."',
    responseContent:
      'Da vang. Anh vui long cho em biet anh muon dat san pham gi va so luong bao nhieu a?',
    processingSummary:
      'Yeu cau chua du thong tin san pham, so luong. He thong can hoi bo sung.',
    extractedFacts: [
      "Co ngay giao va dia chi tham chieu.",
      "Thieu ten san pham.",
      "Thieu so luong."
    ],
    responseHighlights: [
      "Yeu cau bo sung ten san pham.",
      "Yeu cau bo sung so luong."
    ],
  },
  {
    id: "LOG00005",
    agentEmail: "hoanganh@gmail.com",
    customerName: "Nuong Han Quoc Korgi",
    zaloGroup: "Khach le 02",
    createdAt: "09:08 07/11/2025",
    orderCode: "CREATE_ORDER",
    requestContent: '"Cho anh 20 ket bia Tiger, giao o 55 Nguyen Trai, Q1 nhe."',
    responseContent:
      'Da vang, em chot don 20 ket bia Tiger den 55 Nguyen Trai, Q1 cho anh a.',
    processingSummary:
      'Don tao moi 20 ket bia Tiger, dia diem 55 Nguyen Trai Q1, du dieu kien xu ly.',
    extractedFacts: [
      "So luong: 20 ket bia Tiger.",
      "Dia diem: 55 Nguyen Trai, Q1.",
      "Khong co loi he thong."
    ],
    responseHighlights: [
      "Da chot don 20 ket bia Tiger.",
      "Thong tin giao hang da day du."
    ],
  },
];

export const getAgentById = (id: string) =>
  agentSystemRows.find((agent) => agent.id === id);

export const getAgentLogById = (id: string) =>
  agentWorkLogs.find((log) => log.id === id);
