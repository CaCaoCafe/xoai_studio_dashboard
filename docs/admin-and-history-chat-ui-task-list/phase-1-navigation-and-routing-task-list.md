# Task List Phase 1: Navigation and Routing Foundation

## Mục tiêu

Phase 1 tập trung chuẩn hóa điều hướng tổng thể để người dùng đi đúng vào các
màn hình mới của đợt update:

- Quản lý lịch sử chat
- Quản trị hệ thống

Không còn điều hướng chính tới các màn hình legacy đã xác định loại bỏ.

## Quyết định đầu vào đã chốt

- Header menu mới chỉ giữ 2 nhóm chính:
  - `Quản lý lịch sử` -> `/quan-ly-lich-su`
  - `Quản trị hệ thống` -> `/quan-tri-he-thong/quan-ly-nguoi-dung`
- Route gốc `/` sẽ không redirect về `/quan-ly-don-hang` nữa.
- Nhóm route cũ vẫn có thể tồn tại tạm trong code ở phase này, nhưng không còn
  xuất hiện trên luồng điều hướng chính.

## Ngoài phạm vi của Phase 1

- Chưa implement đầy đủ dữ liệu cho `/quan-ly-lich-su`.
- Chưa gỡ triệt để toàn bộ file code legacy.
- Chưa refactor sâu giao diện theo token Xoài Studio.

## File chính sẽ sửa

- [src/components/site-header.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/components/site-header.tsx)
- [src/app/(app)/page.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/page.tsx)
- [src/app/(app)/(dashboard)/dashboard-provider.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/(dashboard)/dashboard-provider.tsx)
- [src/components/sidebar/giam-sat-agent-sidebar.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/components/sidebar/giam-sat-agent-sidebar.tsx)

## Task list

### 1. Cập nhật header navigation

- [x] Bỏ các mục menu cũ:
  - `Quản lý đơn hàng`
  - `Quản lý khách hàng`
  - `Giám sát Agent`
- [x] Thêm mục `Quản lý lịch sử` trỏ tới `/quan-ly-lich-su`.
- [x] Giữ mục `Quản trị hệ thống` trỏ tới `/quan-tri-he-thong`.
- [x] Kiểm tra trạng thái `active` theo `pathname` cho các route mới.

Kết quả mong muốn:
  Header chỉ phản ánh IA mới của hệ thống.

### 2. Cập nhật route mặc định khi vào ứng dụng

- [x] Sửa redirect tại `/` từ `/quan-ly-don-hang` sang route mới đã chốt.
- [x] Chốt một route mặc định duy nhất (khuyến nghị: `/quan-ly-lich-su`).
- [x] Kiểm tra không tạo redirect loop khi chưa đăng nhập/đã đăng nhập.

Kết quả mong muốn:
  Người dùng vào app đi thẳng tới flow mới.

### 3. Chuẩn hóa provider/sidebar theo route mới

- [x] Rà `dashboard-provider.tsx` để không hiển thị sidebar legacy không còn
  dùng.
- [x] Nếu giữ tạm sidebar legacy, đảm bảo không có đường dẫn từ menu chính tới
  các route đó.
- [x] Gắn kế hoạch deprecate rõ ràng cho `giam-sat-agent-sidebar`.

Kết quả mong muốn:
  Layout không còn phụ thuộc vào menu cũ ở luồng điều hướng chính.

### 4. Kiểm tra điều hướng trên desktop và mobile

- [x] Test menu desktop (button link).
- [x] Test menu mobile qua dropdown.
- [x] Test direct URL cho `/quan-tri-he-thong/...` vẫn hoạt động bình thường.

Kết quả mong muốn:
  Điều hướng mới ổn định trên mọi breakpoint.

### 5. Cập nhật tài liệu điều hướng

- [x] Cập nhật tài liệu update chính với routing mới nếu có thay đổi phát sinh.
- [x] Ghi rõ các route legacy đã bị ẩn khỏi menu chính.

Kết quả mong muốn:
  Tài liệu và điều hướng triển khai khớp nhau.

## Acceptance criteria

- [x] Header không còn hiển thị menu `quan-ly-don-hang`, `quan-ly-khach-hang`,
  `giam-sat-agent/trang-thai-he-thong`.
- [x] Route gốc `/` redirect tới route mới đã chốt.
- [x] Điều hướng desktop/mobile hoạt động nhất quán.
- [x] Không có link từ menu chính trỏ về màn hình legacy.

## Ghi chú mở

- Nếu cần giai đoạn chuyển tiếp, có thể giữ route legacy với redirect mềm thay
  vì xóa ngay ở Phase 1.
