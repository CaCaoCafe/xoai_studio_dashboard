# Task List Phase 5: Xoai Studio UI Alignment and Release Readiness

## Mục tiêu

Phase 5 hoàn thiện giao diện theo form Xoài Studio và khóa chất lượng trước
release.

Trọng tâm:

- Đồng bộ token màu và visual language
- Hoàn thiện consistency UI giữa các màn hình mới
- Thực hiện regression test và chốt release checklist

## Quyết định đầu vào đã chốt

- Giao diện ưu tiên palette và tinh thần thương hiệu Xoài Studio.
- Chuẩn hóa trước ở các màn hình thuộc phạm vi update hiện tại.
- Mọi thay đổi style phải giữ khả năng sử dụng tốt ở desktop và mobile.

## Ngoài phạm vi của Phase 5

- Không mở thêm chức năng nghiệp vụ mới.
- Không làm redesign các module không thuộc phạm vi update.
- Không triển khai dark mode mới nếu chưa có yêu cầu chính thức.

## File chính sẽ sửa

- [src/app/globals.css](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/globals.css)
- [src/components/site-header.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/components/site-header.tsx)
- [src/components/sidebar/app-sidebar.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/components/sidebar/app-sidebar.tsx)
- [src/components/sidebar/nav-users-manager.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/components/sidebar/nav-users-manager.tsx)
- [src/app/(app)/quan-tri-he-thong/quan-ly-nguoi-dung/users-manager.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/quan-tri-he-thong/quan-ly-nguoi-dung/users-manager.tsx)
- [src/app/(app)/quan-tri-he-thong/quan-ly-tac-nhan/role-manager.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/quan-tri-he-thong/quan-ly-tac-nhan/role-manager.tsx)
- [src/app/(app)/quan-tri-he-thong/quan-ly-quyen-han/permission-manager.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/quan-tri-he-thong/quan-ly-quyen-han/permission-manager.tsx)
- [src/app/(app)/(dashboard)/quan-ly-lich-su/history-manager.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/(dashboard)/quan-ly-lich-su/history-manager.tsx)
- [src/app/(app)/(dashboard)/quan-ly-lich-su/[id]/history-detail.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/(dashboard)/quan-ly-lich-su/[id]/history-detail.tsx)

## Task list

### 1. Chuẩn hóa design token theo form Xoài Studio

- [x] Cập nhật bộ biến màu trong `globals.css`:
  - `--primary`
  - `--accent`
  - `--sidebar-*`
  - `--border`, `--ring`
- [x] Kiểm tra độ tương phản cho text và trạng thái active/hover.
- [x] Đảm bảo token mới không làm vỡ component mặc định.

Kết quả mong muốn:
  Theme toàn cục bám sát định hướng nhận diện Xoài Studio.

### 2. Đồng bộ UI của header + sidebar

- [x] Rà typography, spacing, icon alignment.
- [x] Đồng bộ trạng thái active item ở menu chính và sidebar.
- [x] Rà trạng thái hover/focus theo cùng style guide.

Kết quả mong muốn:
  Điều hướng nhìn thống nhất và có điểm nhấn thương hiệu rõ ràng.

### 3. Đồng bộ UI của list/detail pages trong phạm vi update

- [x] Chuẩn hóa table header, cell spacing, row interaction.
- [x] Chuẩn hóa badge trạng thái và semantic color.
- [x] Chuẩn hóa form field, button variant, dialog action.
- [x] Chuẩn hóa loading/empty/error visuals.

Kết quả mong muốn:
  Các màn hình mới không bị rời rạc về giao diện.

### 4. Kiểm tra responsive và khả năng sử dụng

- [x] Test desktop (>= 1024px).
- [x] Test tablet (~768px).
- [x] Test mobile menu + hành vi cuộn trang.
- [x] Đảm bảo thao tác chính luôn truy cập được bằng 1-2 bước.

Kết quả mong muốn:
  Giao diện dùng ổn trên mọi thiết bị mục tiêu.

### 5. Regression và release checklist

- [x] Chạy lint/type-check/build.
- [x] Smoke test các route chính trong phạm vi update.
- [x] Kiểm tra network calls không còn endpoint legacy.
- [x] Chốt checklist release + rollback note.

Kết quả mong muốn:
  Có đủ điều kiện kỹ thuật để release an toàn.

### 6. Chốt tài liệu bàn giao

- [x] Cập nhật tài liệu update chính theo trạng thái thực tế sau cùng.
- [x] Link đầy đủ task list các phase để team theo dõi tiến độ.
- [x] Ghi rõ các hạng mục deferred (nếu có).

Kết quả mong muốn:
  Bàn giao rõ ràng cho dev, QA và vận hành.

## Acceptance criteria

- [x] Màu sắc và giao diện trong phạm vi update đồng bộ theo form Xoài Studio.
- [x] Các route mới hoạt động ổn định trên desktop và mobile.
- [x] Lint/type-check/build pass.
- [x] Regression trọng yếu không có lỗi blocker.
- [x] Tài liệu release và task list hoàn chỉnh.

## Ghi chú mở

- Nếu brand team có guideline chi tiết hơn (mã màu, font, component rules), ưu
  tiên cập nhật token và component spec trước khi QA vòng cuối.
