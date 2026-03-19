# Frontend Guide - Phase 1 Export Đơn Hàng

## Endpoint
- Method: `GET`
- URL: `/api/v1/orders/export/excel`
- Auth: `Authorization: Bearer <access_token>`
- Response: file Excel (`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`)

## Query Params
- `order_ids` (optional)
  - Chuỗi các order id, phân tách bằng dấu phẩy.
  - Ví dụ: `order_ids=65f...,65a...`
- `status` (optional)
  - Dùng khi không truyền `order_ids`.
  - Nếu không truyền `status`, backend mặc định `pending`.
- `created_at_from` (optional)
- `created_at_to` (optional)
- `delivery_date_from` (optional)
- `delivery_date_to` (optional)

## Format Date hợp lệ
- `YYYY-MM-DD`
  - Ví dụ: `2026-03-01`
- ISO datetime
  - Ví dụ: `2026-03-01T00:00:00+07:00`
  - Hoặc `2026-03-01T00:00:00Z`

## Quy tắc lọc dữ liệu
- Nếu có `order_ids`:
  - Lọc theo danh sách id đó.
  - Có thể kết hợp thêm các param thời gian.
  - `status` không được dùng trong nhánh này.
- Nếu không có `order_ids`:
  - Lọc theo `status` (hoặc mặc định `pending`).
  - Kết hợp thêm các param thời gian nếu có.

## Mã lỗi cần handle
- `400 INVALID_ORDER_IDS`
  - `order_ids` sai format.
- `400 INVALID_DATE_FORMAT`
  - Date không đúng format.
- `404 NO_ORDERS_FOUND_TO_EXPORT`
  - Không có đơn phù hợp filter.
- `500 TEMPLATE_NOT_FOUND: template_order_import.xlsx...`
  - Chưa có template export ở backend.

## Ví dụ gọi API
### 1) Export theo status + khoảng created_at
`/api/v1/orders/export/excel?status=pending&created_at_from=2026-03-01&created_at_to=2026-03-19`

### 2) Export theo order_ids + khoảng delivery_date
`/api/v1/orders/export/excel?order_ids=65f...,65a...&delivery_date_from=2026-03-01&delivery_date_to=2026-03-31`

## Ví dụ frontend (fetch)
```ts
const params = new URLSearchParams({
  status: "pending",
  created_at_from: "2026-03-01",
  created_at_to: "2026-03-19",
});

const res = await fetch(`/api/v1/orders/export/excel?${params.toString()}`, {
  method: "GET",
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

if (!res.ok) {
  const err = await res.json().catch(() => ({}));
  throw new Error(err.detail || `Export failed: ${res.status}`);
}

const blob = await res.blob();
const url = window.URL.createObjectURL(blob);
const a = document.createElement("a");
a.href = url;
a.download = "orders_export.xlsx";
a.click();
window.URL.revokeObjectURL(url);
```
