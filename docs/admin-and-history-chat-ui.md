# Checklist cập nhật giao diện + kết nối API backend cho quản trị hệ thống và lịch sử chat

## Mục tiêu

Tài liệu này mô tả phương án cập nhật giao diện và kết nối API backend cho đợt
nâng cấp tập trung vào:

- Quản trị hệ thống tài khoản
- Quản trị tác nhân và quyền hạn
- Quản lý lịch sử chat giữa user và hệ thống

Mục tiêu chính của bản cập nhật là:

- Chuẩn hóa luồng quản trị theo các màn hình:
  - `/quan-tri-he-thong/quan-ly-nguoi-dung`
  - `/quan-tri-he-thong/quan-ly-nguoi-dung/{id}`
  - `/quan-tri-he-thong/quan-ly-tac-nhan`
  - `/quan-tri-he-thong/quan-ly-quyen-han`
  - `/quan-tri-he-thong/quan-ly-tac-nhan/{id}/chinh-sua`
- Bổ sung màn hình quản lý lịch sử chat:
  - `/quan-ly-lich-su`
  - `/quan-ly-lich-su/{id}`
- Loại bỏ toàn bộ logic UI và API của các màn hình cũ:
  - `/quan-ly-don-hang`
  - `/quan-ly-khach-hang`
  - `/giam-sat-agent/trang-thai-he-thong`
- Đồng bộ màu sắc và ngôn ngữ giao diện theo form Xoài Studio.

Ngoài phạm vi của bản cập nhật này:

- Không thay đổi luồng xác thực (`dang-nhap`, `xac-thuc`, `doi-mat-khau`).
- Không thay đổi logic nghiệp vụ của các module không nằm trong danh sách route
  mục tiêu.
- Không yêu cầu redesign lại toàn bộ component library, chỉ chuẩn hóa token và
  style được sử dụng ở các màn hình trong phạm vi.

## Hiện trạng hệ thống

### 1. Menu cấp cao vẫn ưu tiên màn hình cũ

Ở thời điểm hiện tại, điều hướng chính trên header vẫn chứa các mục:

- Quản lý đơn hàng
- Quản lý khách hàng
- Giám sát Agent

Điểm đang giữ logic này:

- [src/components/site-header.tsx](../src/components/site-header.tsx)
- [src/app/(app)/page.tsx](../src/app/(app)/page.tsx)
  - route gốc đang redirect mặc định về `/quan-ly-don-hang`

Hệ quả:

- Luồng sử dụng vẫn dẫn người dùng vào module cũ.
- Các màn hình mới cho quản trị và lịch sử chat chưa trở thành first-class menu.

### 2. Các màn hình quản trị hệ thống đã có nhưng chưa được định nghĩa như trục chính

Nhóm route quản trị đã tồn tại và có kết nối API backend:

- `src/app/(app)/quan-tri-he-thong/quan-ly-nguoi-dung/*`
- `src/app/(app)/quan-tri-he-thong/quan-ly-tac-nhan/*`
- `src/app/(app)/quan-tri-he-thong/quan-ly-quyen-han/*`

Data layer tương ứng:

- [src/lib/data/nguoi-dung.ts](../src/lib/data/nguoi-dung.ts)
- [src/lib/data/tac-nhan.ts](../src/lib/data/tac-nhan.ts)
- [src/lib/data/quyen-han.ts](../src/lib/data/quyen-han.ts)

Hệ quả:

- Tính năng nền tảng đã có, nhưng chưa đóng vai trò chính trong IA/menu tổng thể.

### 3. Chưa có module quản lý lịch sử chat

Trong code hiện tại chưa có route `quan-ly-lich-su` và chưa có data service cho
conversation history.

Hệ quả:

- Chưa đáp ứng yêu cầu mỗi dòng là 1 conversation.
- Chưa có trang chi tiết conversation để xem lịch sử, trạng thái quan tâm,
  thời gian, tên khách hàng.

### 4. Logic và API của màn hình cũ vẫn còn hoạt động

Các nhóm màn hình cũ vẫn tồn tại đầy đủ:

- `src/app/(app)/(dashboard)/quan-ly-don-hang/*`
- `src/app/(app)/(dashboard)/quan-ly-khach-hang/*`
- `src/app/(app)/(dashboard)/giam-sat-agent/trang-thai-he-thong/*`

Các data service/API call cũ liên quan:

- [src/lib/data/order.ts](../src/lib/data/order.ts)
- [src/lib/data/client.ts](../src/lib/data/client.ts)
- [src/lib/data/client-group.ts](../src/lib/data/client-group.ts)
- [src/lib/data/group-products.ts](../src/lib/data/group-products.ts)
- [src/lib/data/group-ship-tos.ts](../src/lib/data/group-ship-tos.ts)
- [src/lib/data/group-ship-to-products.ts](../src/lib/data/group-ship-to-products.ts)
- [src/lib/data/agent.ts](../src/lib/data/agent.ts)
  - phần liên quan riêng tới `/giam-sat-agent/trang-thai-he-thong`

Hệ quả:

- Frontend vẫn phụ thuộc vào API cũ.
- Không đúng định hướng chuyển trọng tâm sang quản trị hệ thống + lịch sử chat.

### 5. Theme hiện tại chưa thể hiện rõ form Xoài Studio

Biến màu toàn cục đang ở palette trung tính mặc định:

- [src/app/globals.css](../src/app/globals.css)

Hệ quả:

- Header, sidebar, table, button chưa đồng bộ rõ với nhận diện Xoài Studio.

## Mục tiêu nâng cấp chi tiết

### 1. Chuẩn hóa bộ màn hình chính cho admin vận hành

Bản cập nhật cần đảm bảo vận hành đầy đủ trên các route:

1. Quản lý tài khoản:
   - `/quan-tri-he-thong/quan-ly-nguoi-dung`
2. Chi tiết người dùng:
   - `/quan-tri-he-thong/quan-ly-nguoi-dung/{id}`
3. Quản lý tác nhân:
   - `/quan-tri-he-thong/quan-ly-tac-nhan`
4. Quản lý quyền hạn:
   - `/quan-tri-he-thong/quan-ly-quyen-han`
5. Chi tiết tác nhân:
   - `/quan-tri-he-thong/quan-ly-tac-nhan/{id}/chinh-sua`

### 2. Bổ sung module quản lý lịch sử chat

Cần có 2 màn hình:

1. Danh sách conversation:
   - `/quan-ly-lich-su`
   - mỗi dòng tương ứng đúng 1 conversation
2. Chi tiết conversation:
   - `/quan-ly-lich-su/{id}`
   - hiển thị tối thiểu:
     - lịch sử tin nhắn
     - trạng thái quan tâm
     - thời gian
     - tên khách hàng

### 3. Thay menu cũ bằng menu mới

Cần thay điều hướng để bỏ các menu màn hình cũ và ưu tiên menu mới:

- Bỏ:
  - Quản lý đơn hàng
  - Quản lý khách hàng
  - Giám sát Agent (trang trạng thái hệ thống)
- Thêm/giữ làm menu chính:
  - Quản lý lịch sử chat
  - Quản trị hệ thống (với nhóm người dùng/tác nhân/quyền hạn)

### 4. Loại bỏ API call cũ theo phạm vi màn hình bỏ

- Không còn request từ FE tới các endpoint phục vụ:
  - `orders`
  - `clients/client-groups/group-products/group-ship-tos`
  - `agents` (trong ngữ cảnh `giam-sat-agent/trang-thai-he-thong`)
- Chỉ giữ API phục vụ các màn hình mới trong phạm vi update.

### 5. Đồng bộ giao diện theo form Xoài Studio

- Chuẩn hóa token màu (primary/accent/sidebar/border).
- Chuẩn hóa style bảng danh sách, bộ lọc, nút thao tác, trạng thái loading/empty/error.
- Đồng nhất spacing, radius, typography giữa danh sách và trang chi tiết.

## Thiết kế mục tiêu

### 1. Kiến trúc menu và điều hướng mới

Đề xuất mô hình điều hướng sau update:

1. Menu chính trên header:
   - `Quản lý lịch sử` -> `/quan-ly-lich-su`
   - `Quản trị hệ thống` -> `/quan-tri-he-thong/quan-ly-nguoi-dung`
2. Route gốc `/`:
   - redirect về `/quan-ly-lich-su` hoặc `/quan-tri-he-thong/quan-ly-nguoi-dung`
   - chọn một mặc định thống nhất cho toàn hệ thống
3. Sidebar quản trị hệ thống:
   - giữ nhóm Người dùng / Tác nhân / Quyền hạn như hiện tại

Nguyên tắc:

- Không để menu cấp cao trỏ vào màn hình đã loại bỏ.
- Không để user truy cập route cũ từ luồng chính.

### 2. API mapping cho màn hình giữ lại (đang có)

#### a) Quản lý người dùng

- `GET /nguoi-dung/` (list + phân trang)
- `POST /nguoi-dung/` (tạo mới)
- `GET /nguoi-dung/{id}` (chi tiết)
- `PUT /nguoi-dung/{id}` (cập nhật)
- `DELETE /nguoi-dung/{id}` (xóa)
- `POST /nguoi-dung-tac-nhan/{nguoiDungId}/assign/{tacNhanId}/`
- `POST /nguoi-dung-tac-nhan/{nguoiDungId}/unassign/{tacNhanId}/`

#### b) Quản lý tác nhân

- `GET /tac-nhan/` (list + phân trang)
- `POST /tac-nhan/` (tạo mới)
- `GET /tac-nhan/{id}/` (chi tiết)
- `PUT /tac-nhan/{id}/` (cập nhật)
- `DELETE /tac-nhan/{id}/` (xóa)
- `POST /tac-nhan-quyen-han/{id}/assign-multiple/` (gán quyền hàng loạt)

#### c) Quản lý quyền hạn

- `GET /quyen-han/` (list + phân trang)
- `POST /quyen-han/` (tạo mới)

### 3. API đề xuất cho module quản lý lịch sử chat (cần backend cung cấp)

Đề xuất tối thiểu 2 endpoint đọc dữ liệu:

1. `GET /lich-su-chat/`
   - Query params:
     - `page`, `size`
     - `q` (tìm theo tên khách hàng/số điện thoại/nội dung gần nhất)
     - `trang_thai_quan_tam` (lọc trạng thái)
     - `from_time`, `to_time`
   - Response item gợi ý:
     - `id`
     - `ten_khach_hang`
     - `so_dien_thoai` (nếu có)
     - `trang_thai_quan_tam`
     - `thoi_diem_tin_nhan_cuoi`
     - `tom_tat_hoi_thoai`
     - `tong_so_tin_nhan`

2. `GET /lich-su-chat/{id}/`
   - Response gợi ý:
     - thông tin conversation (id, customer, trạng thái, timestamps)
     - danh sách message theo timeline
       - `message_id`
       - `sender_type` (`user` | `system` | `agent`)
       - `content`
       - `created_at`
       - metadata cần hiển thị (nếu có)

Nếu cần thao tác cập nhật trạng thái quan tâm ngay trên UI, bổ sung:

- `PATCH /lich-su-chat/{id}/trang-thai-quan-tam`

### 4. Chính sách deprecate màn hình và API cũ

Sau khi chuyển menu xong:

1. Gỡ toàn bộ import/use của data layer cũ trong UI:
   - `order.ts`, `client*.ts`, `group-*.ts`, `agent.ts` (nhánh trạng thái hệ thống)
2. Route cũ:
   - chuyển sang 404 hoặc redirect có chủ đích (nếu cần giữ backward compatibility ngắn hạn)
3. Không để bất kỳ action UI nào còn trigger API cũ.

### 5. Chuẩn giao diện Xoài Studio

Thiết kế token nên được chuẩn hóa tối thiểu ở:

- `--primary`, `--primary-foreground`
- `--accent`, `--muted`, `--border`, `--ring`
- `--sidebar`, `--sidebar-accent`, `--sidebar-foreground`

Các thành phần phải đồng bộ style:

- Header/menu chính
- Sidebar + item active
- Table header/body + trạng thái badge
- Form input/select/checkbox
- CTA buttons (primary/secondary/destructive)

## Ví dụ trước và sau cập nhật

### 1. Điều hướng chính

Hiện tại:

```text
Header: Quản lý đơn hàng | Quản lý khách hàng | Giám sát Agent | Quản trị hệ thống
```

Sau cập nhật:

```text
Header: Quản lý lịch sử | Quản trị hệ thống
```

### 2. Màn hình danh sách lịch sử chat

Hiện tại:

```text
Chưa có route /quan-ly-lich-su
```

Sau cập nhật:

```text
/quan-ly-lich-su hiển thị danh sách conversation
mỗi dòng = 1 conversation
click dòng -> /quan-ly-lich-su/{id}
```

### 3. Màn hình chi tiết conversation

Hiện tại:

```text
Chưa có route /quan-ly-lich-su/{id}
```

Sau cập nhật:

```text
Hiển thị timeline chat + trạng thái quan tâm + thời gian + tên khách hàng
```

### 4. API call cũ

Hiện tại:

```text
Vẫn còn API call của order/client/system-status trong flow UI chính
```

Sau cập nhật:

```text
Chỉ còn API call phục vụ quản trị hệ thống và quản lý lịch sử chat
```

## Tác động code dự kiến

Các file nên cập nhật khi triển khai:

- [src/components/site-header.tsx](../src/components/site-header.tsx)
  - thay navigationItems theo menu mới
- [src/app/(app)/page.tsx](../src/app/(app)/page.tsx)
  - đổi route redirect mặc định
- `src/app/(app)/(dashboard)/dashboard-provider.tsx`
  - bỏ nhánh sidebar cho `/giam-sat-agent` (nếu không còn dùng)
- `src/components/sidebar/giam-sat-agent-sidebar.tsx`
  - bỏ hoặc deprecate
- `src/app/(app)/(dashboard)/quan-ly-lich-su/page.tsx` (mới)
- `src/app/(app)/(dashboard)/quan-ly-lich-su/[id]/page.tsx` (mới)
- `src/app/(app)/(dashboard)/quan-ly-lich-su/history-manager.tsx` (mới)
- `src/app/(app)/(dashboard)/quan-ly-lich-su/[id]/history-detail.tsx` (mới)
- `src/lib/data/lich-su-chat.ts` (mới)
  - list/detail conversation APIs
- [src/app/globals.css](../src/app/globals.css)
  - cập nhật token màu theo form Xoài Studio

Các nhóm cần loại bỏ/deprecate:

- `src/app/(app)/(dashboard)/quan-ly-don-hang/*`
- `src/app/(app)/(dashboard)/quan-ly-khach-hang/*`
- `src/app/(app)/(dashboard)/giam-sat-agent/trang-thai-he-thong/*`
- [src/lib/data/order.ts](../src/lib/data/order.ts)
- [src/lib/data/client.ts](../src/lib/data/client.ts)
- [src/lib/data/client-group.ts](../src/lib/data/client-group.ts)
- [src/lib/data/group-products.ts](../src/lib/data/group-products.ts)
- [src/lib/data/group-ship-tos.ts](../src/lib/data/group-ship-tos.ts)
- [src/lib/data/group-ship-to-products.ts](../src/lib/data/group-ship-to-products.ts)
- [src/lib/data/agent.ts](../src/lib/data/agent.ts)

## Checklist implementation

### Tổng quan tiến độ theo phase

- [x] Phase 1: Điều hướng và routing
  - Theo dõi chi tiết tại [docs/admin-and-history-chat-ui-task-list/phase-1-navigation-and-routing-task-list.md](./admin-and-history-chat-ui-task-list/phase-1-navigation-and-routing-task-list.md)
- [x] Phase 2: Ổn định màn hình quản trị hệ thống
  - Theo dõi chi tiết tại [docs/admin-and-history-chat-ui-task-list/phase-2-system-admin-management-task-list.md](./admin-and-history-chat-ui-task-list/phase-2-system-admin-management-task-list.md)
- [x] Phase 3: Module quản lý lịch sử chat
  - Theo dõi chi tiết tại [docs/admin-and-history-chat-ui-task-list/phase-3-chat-history-module-task-list.md](./admin-and-history-chat-ui-task-list/phase-3-chat-history-module-task-list.md)
- [x] Phase 4: Cleanup màn hình và API legacy
  - Theo dõi chi tiết tại [docs/admin-and-history-chat-ui-task-list/phase-4-legacy-screens-and-api-cleanup-task-list.md](./admin-and-history-chat-ui-task-list/phase-4-legacy-screens-and-api-cleanup-task-list.md)
- [x] Phase 5: Đồng bộ giao diện Xoài Studio + release readiness
  - Theo dõi chi tiết tại [docs/admin-and-history-chat-ui-task-list/phase-5-xoai-studio-ui-and-release-readiness-task-list.md](./admin-and-history-chat-ui-task-list/phase-5-xoai-studio-ui-and-release-readiness-task-list.md)

### 1. Chuẩn hóa điều hướng

- [x] Cập nhật header menu theo 2 nhóm mới
- [x] Cập nhật route mặc định khi vào `/`
- [x] Xóa liên kết tới màn hình cũ khỏi UI

### 2. Hoàn thiện màn hình quản trị hệ thống

- [x] Rà lại 5 màn hình mục tiêu đã hoạt động đủ list/detail/create/update/delete
- [x] Đồng bộ style theo form Xoài Studio
- [x] Đảm bảo phân trang, loading, empty, error state nhất quán

### 3. Triển khai module quản lý lịch sử chat

- [x] Tạo list page `/quan-ly-lich-su`
- [x] Tạo detail page `/quan-ly-lich-su/{id}`
- [x] Ánh xạ API list/detail conversation vào data layer
- [x] Đảm bảo click 1 dòng danh sách mở đúng chi tiết conversation

### 4. Gỡ logic và API màn hình cũ

- [x] Gỡ route/page/component cũ khỏi luồng chính
- [x] Gỡ import và call data service cũ
- [x] Kiểm tra không còn network request tới endpoint cũ khi test UI

### 5. Chuẩn hóa theme Xoài Studio

- [x] Cập nhật token màu trong globals
- [x] Rà style active/inactive ở header + sidebar
- [x] Rà style table/form/button/badge theo cùng palette

### 6. Regression test

- [x] Test điều hướng từ header và deep link từng route mới
- [x] Test phân trang và thao tác CRUD trên user/agent/permission
- [x] Test list/detail lịch sử chat
- [x] Test không còn điều hướng tới route cũ từ menu chính

## Tiêu chí hoàn thành

Được xem là hoàn thành khi:

- 7 route trong phạm vi update hoạt động đúng:
  - 5 route quản trị hệ thống
  - 2 route quản lý lịch sử chat
- `/quan-ly-lich-su` hiển thị đúng mỗi dòng là 1 conversation
- `/quan-ly-lich-su/{id}` hiển thị được lịch sử chat + trạng thái quan tâm +
  thời gian + tên khách hàng
- Menu chính không còn mục `quan-ly-don-hang`, `quan-ly-khach-hang`,
  `giam-sat-agent/trang-thai-he-thong`
- Frontend không còn call API cũ liên quan các màn hình đã bỏ
- Giao diện trong phạm vi update đồng bộ theo form Xoài Studio

## Ghi chú triển khai

- Nên rollout theo 2 phase để giảm rủi ro:
  1. chuyển menu + dựng route lịch sử chat + kết nối API mới
  2. deprecate hoàn toàn route và data layer cũ
- Với API lịch sử chat, nên chốt response contract trước khi build UI chi tiết
  để tránh chỉnh sửa diện rộng.
- Nếu cần thời gian chuyển đổi, có thể giữ route cũ ở trạng thái redirect tạm
  thời, nhưng không hiển thị trong menu chính.
- Nên bật logging frontend cho:
  - route truy cập mới
  - tỉ lệ lỗi API lịch sử chat
  - request còn sót về endpoint cũ (nếu có)
