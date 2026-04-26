import axiosInstance from "../axios";

export type OrderItem = {
  id: string;
  order_id: string;
  group_product_id: string;
  product_sap_id: string | null;

  product_name: string; //max 100 chars
  product_name_full: string;
  customer_input_name: string | null;
  agent_input_package: string | null;
  quantity: string;
  price: string;
  sap_unit: string;
};

export type Order = {
  id: string;
  client_id: string;
  client_group_id: string;
  client_group_name: string | null;
  client_zalo_name: string | null;
  group_ship_to_id: string;
  ship_to_sap_id: string | null;

  user_message_content: string | null;
  note: string; //max 100 chars
  total_amount: string;
  status:
    | "creating"
    | "pending"
    | "confirmed"
    | "done"
    | "cancelled"
    | "quantity_warning"; // default: "pending"
  delivery_date: string | null; // ISO date string or null
  delivery_location: string | null;

  is_active: boolean;
  items: OrderItem[] | null;

  created_at: string; // ISO date string
  updated_at: string; // ISO date string
};

export type OrderListResponse = {
  items: Order[];
  total: number;
  page: number;
  size: number;
};

export type ExportOrderPayload = {
  order_ids?: string; // Comma-separated list of order IDs
  status?: string;
  created_at_from?: string;
  created_at_to?: string;
  delivery_date_from?: string;
  delivery_date_to?: string;
};

export type UpdateOrderPayload = {
  delivery_date?: string; // e.g. "2025-12-18T09:36:54.909Z"
  // status?: "pending" | "confirmed" | "shipped" | "cancelled";
  delivery_location?: string; // max 255 chars
  // total_amount?: string;
  note?: string; // max 100 chars
  group_ship_to_id?: string;
  items?: (Pick<
    OrderItem,
    | "group_product_id"
    | "product_sap_id"
    | "product_name"
    | "product_name_full"
    | "customer_input_name"
    | "agent_input_package"
    | "quantity"
    | "price"
    | "sap_unit"
  > & {
    id?: string; // Optional id - omit for new items, include for updating existing items
  })[];
};

export type OrderListParams = {
  client_id?: string;
  status?: string;
  q?: string;
  delivery_date_from?: string;
  delivery_date_to?: string;
  created_at_from?: string;
  created_at_to?: string;
  sort_by?: "created_at" | "delivery_date";
  sort_order?: "asc" | "desc";
};

export async function getOrderList(
  page: number = 1,
  size: number = 10,
  params: OrderListParams = {}
): Promise<OrderListResponse> {
  const res = await axiosInstance.get(`/orders/`, {
    params: {
      page,
      size,
      ...params,
    },
  });
  return res.data;
}

export async function getOrderById(orderId: string): Promise<Order> {
  const res = await axiosInstance.get(`/orders/${orderId}`);
  return res.data;
}

export async function updateOrderById(
  orderId: string,
  payload: UpdateOrderPayload,
): Promise<Order> {
  const res = await axiosInstance.put(`/orders/${orderId}`, payload);
  return res.data;
}

export async function deleteOrderById(orderId: string) {
  const res = await axiosInstance.delete(`/orders/${orderId}`);
  return res.data;
}

export async function exportOrdersToExcel(
  payload: ExportOrderPayload,
): Promise<Blob> {
  const res = await axiosInstance.get(`/order-exports/export/excel`, {
    params: payload,
    responseType: "blob",
  });
  return res.data;
}

export async function confirmOrder(orderId: string): Promise<Order> {
  const res = await axiosInstance.patch(`/orders/${orderId}/confirm`);
  return res.data;
}
