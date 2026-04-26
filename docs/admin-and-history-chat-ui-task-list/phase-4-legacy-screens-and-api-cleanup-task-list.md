# Task List Phase 4: Legacy Screens and API Cleanup

## Mục tiêu

Phase 4 loại bỏ triệt để logic màn hình cũ và API call cũ không còn thuộc phạm
vi sản phẩm mới.

Các nhóm cần cleanup:

- `/quan-ly-don-hang`
- `/quan-ly-khach-hang`
- `/giam-sat-agent/trang-thai-he-thong`

## Quyết định đầu vào đã chốt

- Không giữ link vào các màn hình legacy từ bất kỳ menu chính nào.
- Các API call cũ liên quan màn hình đã bỏ phải được gỡ khỏi frontend.
- Nếu cần tương thích tạm thời, route legacy chỉ nên redirect hoặc trả 404 có
  chủ đích.

## Ngoài phạm vi của Phase 4

- Không đổi nghiệp vụ của module quản trị hệ thống.
- Không đổi nghiệp vụ của module lịch sử chat đã triển khai ở phase trước.
- Không thêm tính năng mới cho module khác.

## File chính sẽ sửa

- [src/app/(app)/(dashboard)/quan-ly-don-hang/page.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/(dashboard)/quan-ly-don-hang/page.tsx)
- [src/app/(app)/(dashboard)/quan-ly-khach-hang/page.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/(dashboard)/quan-ly-khach-hang/page.tsx)
- [src/app/(app)/(dashboard)/giam-sat-agent/trang-thai-he-thong/page.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/(dashboard)/giam-sat-agent/trang-thai-he-thong/page.tsx)
- [src/components/site-header.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/components/site-header.tsx)
- [src/lib/data/order.ts](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/lib/data/order.ts)
- [src/lib/data/client.ts](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/lib/data/client.ts)
- [src/lib/data/client-group.ts](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/lib/data/client-group.ts)
- [src/lib/data/group-products.ts](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/lib/data/group-products.ts)
- [src/lib/data/group-ship-tos.ts](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/lib/data/group-ship-tos.ts)
- [src/lib/data/group-ship-to-products.ts](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/lib/data/group-ship-to-products.ts)
- [src/lib/data/agent.ts](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/lib/data/agent.ts)

## Task list

### 1. Gỡ route legacy khỏi luồng chính

- [x] Xóa link và CTA còn sót trỏ tới route legacy.
- [x] Đảm bảo không còn redirect mặc định về route legacy.
- [x] Chọn chiến lược cho route cũ:
  - redirect về route mới, hoặc
  - trả 404.

Kết quả mong muốn:
  Người dùng không thể đi vào route cũ từ flow chính.

### 2. Gỡ component/page legacy không còn sử dụng

- [x] Rà `src/app/(app)/(dashboard)/quan-ly-don-hang/*`.
- [x] Rà `src/app/(app)/(dashboard)/quan-ly-khach-hang/*`.
- [x] Rà `src/app/(app)/(dashboard)/giam-sat-agent/trang-thai-he-thong/*`.
- [x] Xóa hoặc đánh dấu deprecate có kiểm soát.

Kết quả mong muốn:
  Codebase giảm nhiễu, tập trung vào module mới.

### 3. Gỡ data service/API call cũ

- [x] Rà import từ `@/lib/data/order`.
- [x] Rà import từ `@/lib/data/client*` và `group-*`.
- [x] Rà import từ `@/lib/data/agent` cho ngữ cảnh system status cũ.
- [x] Xóa function không còn caller.

Kết quả mong muốn:
  Frontend không còn phát sinh request tới endpoint đã loại bỏ.

### 4. Rà dead code và dependency liên quan

- [x] Dùng `rg` để xác nhận không còn tham chiếu route/API legacy.
- [x] Gỡ constants/type/helper chỉ phục vụ module cũ.
- [x] Chạy type-check để phát hiện import dangling.

Kết quả mong muốn:
  Không còn dead import/dead route sau cleanup.

### 5. Cập nhật tài liệu cleanup

- [x] Cập nhật tài liệu update chính: đánh dấu trạng thái deprecate hoàn tất.
- [x] Ghi rõ danh sách endpoint không còn dùng ở FE.
- [x] Ghi chú hướng rollback tối thiểu nếu cần.

Kết quả mong muốn:
  Team có hồ sơ kỹ thuật rõ ràng sau khi cleanup.

## Acceptance criteria

- [x] Không còn điều hướng chính tới `quan-ly-don-hang`,
  `quan-ly-khach-hang`, `giam-sat-agent/trang-thai-he-thong`.
- [x] Không còn import active từ data service cũ trong module chạy production.
- [x] Type-check/build pass sau cleanup.
- [x] Tài liệu deprecate được cập nhật đầy đủ.

## Ghi chú mở

- Nếu một phần route legacy cần giữ tạm do vận hành, phải ghi rõ thời hạn sunset
  và owner chịu trách nhiệm gỡ dứt điểm.
