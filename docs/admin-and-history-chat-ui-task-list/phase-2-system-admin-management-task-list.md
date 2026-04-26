# Task List Phase 2: System Administration Screens Stabilization

## Mục tiêu

Phase 2 tập trung hoàn thiện và chuẩn hóa nhóm màn hình quản trị hệ thống đang có:

- Quản lý người dùng
- Chi tiết người dùng
- Quản lý tác nhân
- Chi tiết tác nhân
- Quản lý quyền hạn

Mục tiêu là đảm bảo các màn hình này vận hành ổn định với backend API hiện tại,
và có cùng tiêu chuẩn UX (loading/empty/error/pagination/action feedback).

## Quyết định đầu vào đã chốt

- Giữ nguyên contract API hiện có cho:
  - `/nguoi-dung/*`
  - `/tac-nhan/*`
  - `/quyen-han/*`
- Chưa mở rộng nghiệp vụ mới ngoài phạm vi CRUD + assign/unassign.
- Ưu tiên cải thiện tính ổn định và tính nhất quán trước khi mở rộng tính năng.

## Ngoài phạm vi của Phase 2

- Chưa triển khai module lịch sử chat.
- Chưa gỡ bỏ file code legacy.
- Chưa tối ưu sâu performance backend.

## File chính sẽ sửa

- [src/app/(app)/quan-tri-he-thong/quan-ly-nguoi-dung/users-manager.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/quan-tri-he-thong/quan-ly-nguoi-dung/users-manager.tsx)
- [src/app/(app)/quan-tri-he-thong/quan-ly-nguoi-dung/[id]/user-detail.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/quan-tri-he-thong/quan-ly-nguoi-dung/[id]/user-detail.tsx)
- [src/app/(app)/quan-tri-he-thong/quan-ly-nguoi-dung/tao-moi/create-user.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/quan-tri-he-thong/quan-ly-nguoi-dung/tao-moi/create-user.tsx)
- [src/app/(app)/quan-tri-he-thong/quan-ly-nguoi-dung/[id]/sua-thong-tin/user-editor.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/quan-tri-he-thong/quan-ly-nguoi-dung/[id]/sua-thong-tin/user-editor.tsx)
- [src/app/(app)/quan-tri-he-thong/quan-ly-tac-nhan/role-manager.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/quan-tri-he-thong/quan-ly-tac-nhan/role-manager.tsx)
- [src/app/(app)/quan-tri-he-thong/quan-ly-tac-nhan/[id]/chinh-sua/role-editor.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/quan-tri-he-thong/quan-ly-tac-nhan/[id]/chinh-sua/role-editor.tsx)
- [src/app/(app)/quan-tri-he-thong/quan-ly-tac-nhan/tao-tac-nhan/create-role.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/quan-tri-he-thong/quan-ly-tac-nhan/tao-tac-nhan/create-role.tsx)
- [src/app/(app)/quan-tri-he-thong/quan-ly-quyen-han/permission-manager.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/quan-tri-he-thong/quan-ly-quyen-han/permission-manager.tsx)
- [src/lib/data/nguoi-dung.ts](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/lib/data/nguoi-dung.ts)
- [src/lib/data/tac-nhan.ts](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/lib/data/tac-nhan.ts)
- [src/lib/data/quyen-han.ts](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/lib/data/quyen-han.ts)

## Task list

### 1. Chuẩn hóa trạng thái tải dữ liệu và lỗi

- [x] Đồng nhất loading state cho tất cả list/detail page.
- [x] Đồng nhất error message từ `getErrorMessage(...)`.
- [x] Đảm bảo empty state hiển thị thống nhất (copy + style).

Kết quả mong muốn:
  Trải nghiệm người dùng đồng đều giữa tất cả màn hình quản trị.

### 2. Rà soát pagination và query param

- [x] Chuẩn hóa tham số `trang` cho toàn bộ danh sách.
- [x] Kiểm tra đồng bộ giữa state nội bộ và URL query.
- [x] Đảm bảo refresh trang vẫn giữ đúng phân trang hiện tại.

Kết quả mong muốn:
  Pagination hoạt động nhất quán, không nhảy trang sai.

### 3. Rà soát đầy đủ hành vi CRUD người dùng

- [x] Test tạo mới người dùng.
- [x] Test xem chi tiết người dùng.
- [x] Test sửa thông tin người dùng.
- [x] Test xóa người dùng.
- [x] Test guard không cho xóa chính tài khoản hiện tại.

Kết quả mong muốn:
  CRUD user hoạt động end-to-end và có guard an toàn.

### 4. Rà soát hành vi gán/gỡ tác nhân cho người dùng

- [x] Test assign tác nhân vào user ở màn hình detail.
- [x] Test unassign tác nhân khỏi user.
- [x] Chặn gán trùng tác nhân đã có.
- [x] Đảm bảo `mutate()` cập nhật UI ngay sau thao tác.

Kết quả mong muốn:
  Luồng phân quyền user-agent chính xác và phản hồi UI rõ ràng.

### 5. Rà soát CRUD tác nhân và gán quyền

- [x] Test tạo tác nhân mới + chọn quyền.
- [x] Test chỉnh sửa thông tin tác nhân.
- [x] Test cập nhật danh sách quyền cho tác nhân.
- [x] Test xóa tác nhân.

Kết quả mong muốn:
  Luồng role/permission chạy đúng theo contract backend.

### 6. Rà soát màn hình quản lý quyền hạn

- [x] Kiểm tra list quyền hạn với phân trang.
- [x] Kiểm tra flow tạo quyền mới (nếu bật lại action tạo).
- [x] Đồng bộ style bảng và form theo chuẩn chung phase.

Kết quả mong muốn:
  Permission manager ổn định và đồng nhất giao diện.

### 7. Chuẩn hóa copy/label và UX feedback

- [x] Rà soát label tiếng Việt cho rõ nghiệp vụ.
- [x] Đồng bộ thông báo toast thành công/thất bại.
- [x] Rà lại các nút `Hủy`, `Lưu`, `Xóa` theo cùng pattern.

Kết quả mong muốn:
  UI có ngôn ngữ rõ ràng, dễ dùng và giảm nhầm thao tác.

## Acceptance criteria

- [x] 5 màn hình quản trị mục tiêu hoạt động ổn định với API hiện có.
- [x] CRUD user/agent và assign permission không lỗi trên luồng chính.
- [x] Pagination + loading + empty + error nhất quán.
- [x] Không có regression lớn ở điều hướng nội bộ quản trị hệ thống.

## Ghi chú mở

- Nếu backend thay đổi response schema, ưu tiên cập nhật data layer tại
  `src/lib/data/*` trước khi chạm vào component UI.
