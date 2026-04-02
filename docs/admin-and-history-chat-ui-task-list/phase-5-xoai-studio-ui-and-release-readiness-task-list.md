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

- [ ] Cập nhật bộ biến màu trong `globals.css`:
  - `--primary`
  - `--accent`
  - `--sidebar-*`
  - `--border`, `--ring`
- [ ] Kiểm tra độ tương phản cho text và trạng thái active/hover.
- [ ] Đảm bảo token mới không làm vỡ component mặc định.

Kết quả mong muốn:
  Theme toàn cục bám sát định hướng nhận diện Xoài Studio.

### 2. Đồng bộ UI của header + sidebar

- [ ] Rà typography, spacing, icon alignment.
- [ ] Đồng bộ trạng thái active item ở menu chính và sidebar.
- [ ] Rà trạng thái hover/focus theo cùng style guide.

Kết quả mong muốn:
  Điều hướng nhìn thống nhất và có điểm nhấn thương hiệu rõ ràng.

### 3. Đồng bộ UI của list/detail pages trong phạm vi update

- [ ] Chuẩn hóa table header, cell spacing, row interaction.
- [ ] Chuẩn hóa badge trạng thái và semantic color.
- [ ] Chuẩn hóa form field, button variant, dialog action.
- [ ] Chuẩn hóa loading/empty/error visuals.

Kết quả mong muốn:
  Các màn hình mới không bị rời rạc về giao diện.

### 4. Kiểm tra responsive và khả năng sử dụng

- [ ] Test desktop (>= 1024px).
- [ ] Test tablet (~768px).
- [ ] Test mobile menu + hành vi cuộn trang.
- [ ] Đảm bảo thao tác chính luôn truy cập được bằng 1-2 bước.

Kết quả mong muốn:
  Giao diện dùng ổn trên mọi thiết bị mục tiêu.

### 5. Regression và release checklist

- [ ] Chạy lint/type-check/build.
- [ ] Smoke test các route chính trong phạm vi update.
- [ ] Kiểm tra network calls không còn endpoint legacy.
- [ ] Chốt checklist release + rollback note.

Kết quả mong muốn:
  Có đủ điều kiện kỹ thuật để release an toàn.

### 6. Chốt tài liệu bàn giao

- [ ] Cập nhật tài liệu update chính theo trạng thái thực tế sau cùng.
- [ ] Link đầy đủ task list các phase để team theo dõi tiến độ.
- [ ] Ghi rõ các hạng mục deferred (nếu có).

Kết quả mong muốn:
  Bàn giao rõ ràng cho dev, QA và vận hành.

## Acceptance criteria

- [ ] Màu sắc và giao diện trong phạm vi update đồng bộ theo form Xoài Studio.
- [ ] Các route mới hoạt động ổn định trên desktop và mobile.
- [ ] Lint/type-check/build pass.
- [ ] Regression trọng yếu không có lỗi blocker.
- [ ] Tài liệu release và task list hoàn chỉnh.

## Ghi chú mở

- Nếu brand team có guideline chi tiết hơn (mã màu, font, component rules), ưu
  tiên cập nhật token và component spec trước khi QA vòng cuối.
