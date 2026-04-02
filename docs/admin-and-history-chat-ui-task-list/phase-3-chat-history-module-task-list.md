# Task List Phase 3: Chat History Module and Backend API Integration

## Mục tiêu

Phase 3 triển khai đầy đủ module quản lý lịch sử chat gồm:

- Danh sách conversation: `/quan-ly-lich-su`
- Chi tiết conversation: `/quan-ly-lich-su/{id}`

Mỗi dòng danh sách là một conversation, và trang chi tiết hiển thị đủ timeline
chat + trạng thái quan tâm + thông tin khách hàng.

## Quyết định đầu vào đã chốt

- Dữ liệu lịch sử chat lấy từ backend API mới cho module này.
- List page phải hỗ trợ phân trang.
- Detail page phải hiển thị theo thứ tự thời gian rõ ràng.
- Nếu API chưa hỗ trợ đủ trường, frontend hiển thị fallback an toàn (`-`).

## Ngoài phạm vi của Phase 3

- Chưa tối ưu realtime/polling cho lịch sử chat.
- Chưa xây dashboard analytics chuyên sâu cho conversation.
- Chưa xử lý các thao tác nghiệp vụ ngoài phạm vi list/detail (trừ khi backend
  chốt thêm endpoint cập nhật trạng thái quan tâm).

## File chính sẽ sửa

- [src/app/(app)/(dashboard)/quan-ly-lich-su/page.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/(dashboard)/quan-ly-lich-su/page.tsx)
- [src/app/(app)/(dashboard)/quan-ly-lich-su/history-manager.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/(dashboard)/quan-ly-lich-su/history-manager.tsx)
- [src/app/(app)/(dashboard)/quan-ly-lich-su/[id]/page.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/(dashboard)/quan-ly-lich-su/[id]/page.tsx)
- [src/app/(app)/(dashboard)/quan-ly-lich-su/[id]/history-detail.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/app/(app)/(dashboard)/quan-ly-lich-su/[id]/history-detail.tsx)
- [src/lib/data/lich-su-chat.ts](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/lib/data/lich-su-chat.ts)
- [src/components/site-header.tsx](/Users/aldenrs/Documents/project/xoai_studio_dashboard/src/components/site-header.tsx)

## Task list

### 1. Tạo data layer cho lịch sử chat

- [ ] Tạo `src/lib/data/lich-su-chat.ts`.
- [ ] Định nghĩa type cho list response và detail response.
- [ ] Tạo hàm gọi API list conversation.
- [ ] Tạo hàm gọi API detail conversation.
- [ ] (Optional) Tạo hàm update trạng thái quan tâm nếu backend hỗ trợ.

Kết quả mong muốn:
  Frontend có một data layer rõ ràng, typed, dễ tái sử dụng cho module mới.

### 2. Tạo màn hình danh sách `/quan-ly-lich-su`

- [ ] Tạo `page.tsx` để đọc query params phân trang/lọc.
- [ ] Tạo `history-manager.tsx` hiển thị bảng conversation.
- [ ] Mỗi row thể hiện các trường chính:
  - tên khách hàng
  - trạng thái quan tâm
  - thời gian tin nhắn cuối
  - tóm tắt hội thoại
- [ ] Click row điều hướng sang `/quan-ly-lich-su/{id}`.

Kết quả mong muốn:
  Danh sách chat history đáp ứng đúng yêu cầu “mỗi dòng là 1 conversation”.

### 3. Tạo màn hình chi tiết `/quan-ly-lich-su/{id}`

- [ ] Tạo `page.tsx` nhận `id` từ params.
- [ ] Tạo `history-detail.tsx` hiển thị thông tin conversation.
- [ ] Hiển thị timeline tin nhắn theo thứ tự thời gian.
- [ ] Hiển thị rõ:
  - trạng thái quan tâm
  - thời gian
  - tên khách hàng
- [ ] Có điều hướng quay lại danh sách.

Kết quả mong muốn:
  Người vận hành đọc được đầy đủ bối cảnh hội thoại trong một trang.

### 4. Bổ sung bộ lọc/tìm kiếm cơ bản cho list

- [ ] Thêm filter theo từ khóa khách hàng hoặc nội dung.
- [ ] Thêm filter theo trạng thái quan tâm (nếu API có).
- [ ] Thêm filter theo khoảng thời gian (nếu API có).
- [ ] Đồng bộ filter state với URL query params.

Kết quả mong muốn:
  Người dùng lọc và truy vết conversation nhanh hơn.

### 5. Chuẩn hóa loading/empty/error state

- [ ] Loading state cho list/detail rõ ràng.
- [ ] Empty state khi không có conversation.
- [ ] Error state với message dễ hiểu.
- [ ] Retry action đơn giản ở màn hình lỗi.

Kết quả mong muốn:
  Module mới có UX ổn định, không “đơ” khi API lỗi/chậm.

### 6. Kết nối điều hướng từ menu chính

- [ ] Thêm route `/quan-ly-lich-su` vào header navigation.
- [ ] Kiểm tra active state menu mới.
- [ ] Kiểm tra deep-link vào `/quan-ly-lich-su/{id}` khi refresh trình duyệt.

Kết quả mong muốn:
  Module mới truy cập được trực tiếp từ luồng chính.

## Acceptance criteria

- [ ] Có đủ 2 route mới: `/quan-ly-lich-su` và `/quan-ly-lich-su/{id}`.
- [ ] List page hiển thị đúng mỗi row là 1 conversation.
- [ ] Detail page hiển thị timeline + trạng thái quan tâm + tên khách hàng +
  thời gian.
- [ ] Điều hướng list -> detail -> list hoạt động ổn định.
- [ ] Không có lỗi runtime TypeScript ở module mới.

## Ghi chú mở

- Nếu backend chưa chốt schema cuối, cần khóa nhanh `OpenAPI`/contract để tránh
  sửa UI nhiều lần.
