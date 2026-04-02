# Checklist thiết kế cập nhật action routing cho case FAQ / policy / giá

## Mục tiêu

Tài liệu này mô tả phương án cập nhật phần orchestration để agent không còn
mặc định kéo mọi câu hỏi về flow lead qualification, mà có thể trả lời trực
tiếp các câu hỏi ngắn dạng:

- FAQ
- policy
- decor
- báo giá ngắn
- availability / khả năng nhận lịch

Mục tiêu của bản cập nhật là:

- Trả lời trực tiếp các câu hỏi factual ngắn khi backend đã có đủ dữ liệu để
  gọi RAG.
- Giữ nguyên điểm mạnh hiện có của flow tư vấn nhiều turn:
  - thu slot dần
  - hỏi tiếp thông tin cần thiết
- Chỉ coi slot bắt buộc là blocker cho orchestration.
- Không để slot optional hoặc slot không phù hợp ngữ cảnh chặn `call_rag`.
- Giữ nguyên contract gọi RAG hiện tại:
  - `question`
  - `conversation_history`
- Giữ fallback `handoff` khi RAG không trả được câu hữu ích.

Ngoài phạm vi của bản cập nhật này:

- Không thay đổi KB/RAG corpus trong phase hiện tại.
- Không xây một pricing engine riêng hoặc quote engine riêng.
- Không mở rộng intent taxonomy thành nhiều nhánh rất chi tiết.
- Không xử lý đầy đủ case một turn vừa trả lời slot vừa hỏi một câu mới.
- Không redesign toàn bộ branch catalog.

## Hiện trạng hệ thống

### 1. Action router hiện tại đang quá cứng

Ở thời điểm hiện tại, quyết định action thực tế đang đi theo rule:

- còn `missing_slots` thì `ask_slot`
- hết `missing_slots` thì `call_rag`

Các điểm chính đang giữ rule này:

- [app/services/slot_service.py](../app/services/slot_service.py)
  - `_decide_next_action_for_state(...)`
- [app/services/conversation_service.py](../app/services/conversation_service.py)
  - `decide_next_action_service(...)`
- [app/api/v1/response_message.py](../app/api/v1/response_message.py)
  - bước recompute `missing_slots`
  - bước gọi `decide_next_action_service(...)`

Hệ quả:

- Nếu state còn thiếu slot, hệ thống gần như chắc chắn hỏi tiếp.
- `intent` hiện không đủ sức override rule này.
- Các câu hỏi ngắn kiểu FAQ/policy/giá bị cư xử như một lead tư vấn chưa đủ
  thông tin.

### 2. `missing_slots` hiện đang bị tính rộng hơn blocker thực tế

Trong bước build state hiện tại, mọi slot thuộc branch mà chưa có value đều bị
đưa vào `missing_slots`.

Hệ quả:

- slot optional vẫn bị coi như blocker
- slot không phù hợp với ngữ cảnh hiện tại vẫn có thể chặn `call_rag`

Ví dụ trong schema:

- `prewedding_concept_preference`: `required = false`
- `prewedding_outdoor_location`: `required = false`
- `desired_products_details`: `required = false`

Nhưng runtime hiện tại vẫn có thể hỏi tiếp các slot này như thể bắt buộc.

### 3. Có helper skip slot theo ngữ cảnh nhưng chưa được dùng

Code hiện đã có `_should_skip_missing_slot(...)` cho case như:

- `prewedding_shoot_type = studio`
- `prewedding_outdoor_location` không nên là blocker

Tuy nhiên helper này mới chỉ tồn tại ở code, chưa được dùng trong đường tính
`missing_slots` thực tế.

Hệ quả:

- flow studio-only vẫn có nguy cơ hỏi tiếp địa điểm ngoại cảnh
- agent nhìn có vẻ "quá máy móc" dù code đã có ý định hỗ trợ conditional slot

### 4. Branch classifier đang ép câu hỏi vào một workflow branch

Branch classifier hiện được prompt theo hướng:

- phải chọn đúng một branch tốt nhất từ danh sách branch hiện có

Ngoài ra service còn có fallback:

- nếu không resolve được branch hợp lệ thì dùng branch đầu tiên trong catalog

Điều này ổn với consultation flow, nhưng có nhược điểm với câu hỏi factual
ngắn:

- câu hỏi vẫn bị đẩy vào một branch tư vấn cụ thể
- sau đó branch đó kéo theo bộ slot tương ứng
- rồi rule `missing_slots -> ask_slot` kích hoạt ngay

### 5. Có action selector giàu ngữ nghĩa hơn nhưng chưa được nối vào flow chính

Trong `ai_service.py` hiện đã có hàm `decide_next_action(...)` hỗ trợ các action:

- `ask_slot`
- `call_rag`
- `recommend`
- `quote`
- `handoff`

Prompt của hàm này cũng đã phân biệt:

- `quote` cho case hỏi giá/gói
- `call_rag` cho case hỏi thông tin dịch vụ
- `ask_slot` chỉ khi thực sự cần thêm slot

Tuy nhiên hiện tại flow production chưa gọi hàm này. Nghĩa là:

- action space trong code phong phú hơn hành vi thực tế
- nhưng production path vẫn đang chạy theo rule-based nhị phân

### 6. Hệ quả quan sát được trên live test

Một số hành vi hiện tại cho thấy vấn đề rất rõ:

1. `cọc bao nhiu % ạ`
   - kỳ vọng: trả lời policy cọc hoặc gọi RAG trực tiếp
   - hiện tại: hỏi `wedding_date`

2. `Cổng hoa này là bên c có sẵn hả`
   - kỳ vọng: trả lời thông tin decor / đối tác setup
   - hiện tại: hỏi `wedding_date`

3. `Hi shop! Cho e xin giá chụp ảnh cổng ạ`
   - kỳ vọng: trả lời giá hoặc hỏi làm rõ rất hẹp
   - hiện tại: mở flow wedding day qualification

4. `Tư vấn gói chụp Pre tại Studio`
   - kỳ vọng: hỏi thêm `concept`
   - hiện tại: case này lại hoạt động khá tốt

Kết luận từ hiện trạng:

- flow hiện tại hợp với consultation nhiều turn
- chưa hợp với short-form direct question

## Mục tiêu nâng cấp chi tiết

### 1. Phân biệt rõ direct question và consultation flow

Hệ thống cần phân biệt ít nhất hai loại tình huống:

1. Câu hỏi cần trả lời trực tiếp
   - FAQ
   - policy
   - decor
   - giá
   - availability

2. Câu hỏi/đề bài mang tính tư vấn nhiều turn
   - chọn gói nào phù hợp
   - cần thu thêm bối cảnh để cá nhân hóa câu trả lời

Hai loại này không nên dùng cùng một rule điều phối.

### 2. Chỉ slot bắt buộc mới được chặn `call_rag`

Trong phase này, hệ thống nên phân biệt:

- `blocking_missing_slots`
  - chỉ gồm slot `required = true`
  - có thể trừ thêm các slot bị skip theo điều kiện
- `optional_missing_slots`
  - vẫn có thể tồn tại trong state
  - nhưng không được tự động chặn `call_rag`

### 3. Câu hỏi direct cần có đường đi tới `call_rag` sớm

Nếu current turn là một câu hỏi factual rõ ràng, hệ thống nên có thể:

- đi thẳng `call_rag`
- hoặc `handoff` nếu RAG không có dữ liệu

không nên mặc định:

- hỏi `wedding_date`
- hỏi `wedding_day_schedule`
- hỏi thêm các slot qualification khác

### 4. Flow consultation vẫn phải được giữ nguyên tinh thần

Những case như:

- `Tư vấn gói chụp Pre tại Studio`
- `Bên mình có gói nào phù hợp với ngân sách tụi em không?`
- `Em cần chụp quay ngày cưới, tư vấn giúp em với`

vẫn nên tiếp tục:

- hỏi slot phù hợp
- đi theo flow nhiều turn
- rồi mới `call_rag` khi đã đủ ngữ cảnh cần thiết

### 5. Không để regression từ bản cập nhật builder RAG trước đó

Bản cập nhật này cần tương thích với logic đã có cho:

- `rag_anchor_text`
- `extract_rag_anchor(...)`
- `render_slot_summary(...)`
- `compose_rag_question(...)`

Nghĩa là:

- nếu đã quyết định `call_rag`, payload vẫn phải giữ anchor tốt
- direct question không được làm hỏng chất lượng retrieval

## Thiết kế mục tiêu

### 1. Khái niệm mới: `query_mode`

Đề xuất thêm một lớp quyết định trung gian ở orchestration:

- `query_mode = "slot_answer"`
- `query_mode = "consultation"`
- `query_mode = "direct_lookup"`

Mục đích của `query_mode`:

- không thay intent taxonomy hiện tại
- nhưng đủ để tách direct question khỏi consultation flow

### 2. `classify_query_mode(...)`

`classify_query_mode(...)` là helper để xác định current turn đang thuộc mode
nào.

Đầu vào đề xuất:

- `current_user_message`
- `current_intent`
- `previous_next_slot`
- `current_slots`
- `recent_conversation_history`
- `stored_rag_anchor`
- `asked_slots`
- `blocking_missing_slots`

Rule mục tiêu:

1. Nếu message hiện tại chủ yếu là câu trả lời cho `previous_next_slot`
   - `query_mode = slot_answer`

2. Nếu message hiện tại là câu hỏi rõ ràng và intent thuộc:
   - `ask_service_info`
   - `price_request`
   thì ưu tiên:
   - `query_mode = direct_lookup`

3. Nếu message thể hiện nhu cầu tư vấn mở, ví dụ:
   - `tư vấn gói`
   - `gói nào phù hợp`
   - `em cần chụp quay ngày cưới`
   - `giúp em chọn`
   thì ưu tiên:
   - `query_mode = consultation`

4. Nếu không đủ rõ:
   - ưu tiên deterministic heuristic trước
   - chỉ cân nhắc LLM fallback ở phase sau

Ví dụ:

```text
User: cọc bao nhiu % ạ
=> query_mode = direct_lookup

User: Tư vấn gói chụp Pre tại Studio
=> query_mode = consultation

Bot vừa hỏi: Anh/chị đã chốt ngày cưới cụ thể chưa ạ?
User: 28/03/2026
=> query_mode = slot_answer
```

### 3. `compute_blocking_missing_slots(...)`

Thay vì dùng một danh sách `missing_slots` duy nhất cho mọi mục đích, nên tách
logic thành:

1. `blocking_missing_slots`
   - chỉ lấy branch slot có `required = true`
   - bỏ các slot đã có value
   - áp dụng `_should_skip_missing_slot(...)`
   - sort theo priority và sort order như hiện tại

2. `optional_missing_slots`
   - các slot `required = false`
   - có thể lưu cho analytics hoặc prompt context
   - không chặn `call_rag`

Ví dụ:

- `desired_products_details` ở wedding day:
  - có thể hữu ích cho tư vấn sâu hơn
  - nhưng không nên chặn direct answer

- `prewedding_outdoor_location` khi khách chỉ chụp studio:
  - không nên tiếp tục xuất hiện như blocker

### 4. Hybrid action policy mới

Sau khi merge slot values và tính `query_mode`, action nên được quyết định theo
thứ tự sau:

1. Nếu `query_mode = direct_lookup`
   - ưu tiên `call_rag`

2. Nếu `query_mode = slot_answer` và còn `blocking_missing_slots`
   - `ask_slot`

3. Nếu `query_mode = consultation` và còn `blocking_missing_slots`
   - `ask_slot`

4. Nếu không còn `blocking_missing_slots`
   - `call_rag`

5. Nếu `call_rag` không có dữ liệu hữu ích
   - `handoff`

Nguyên tắc quan trọng:

- direct question không bị branch state hiện tại ép quay lại qualification
- slot answer turn vẫn tiếp tục flow đang mở
- consultation flow vẫn giữ được nhịp thu slot

### 5. Chưa cần bật `quote` trong phase đầu

Mặc dù action selector trong `ai_service.py` đã có `quote`, phase đầu tiên nên
ưu tiên thay đổi nhỏ và dễ kiểm soát hơn:

- mọi direct question, kể cả hỏi giá, trước mắt có thể đi qua `call_rag`
- nếu RAG không trả được thì fallback `handoff`

Lý do:

- hệ thống hiện đã có đường `call_rag` ổn định hơn
- chưa có quote engine riêng
- tránh mở thêm một nhánh response generation mới ngay trong cùng phase

Nếu cần, `quote` có thể là phase sau.

### 6. `branch` trở thành context hỗ trợ, không phải lý do để chặn câu trả lời

Trong direct lookup mode:

- branch vẫn có thể được dùng làm context cho slot extraction hoặc logging
- nhưng branch không được tự động kéo theo full qualification flow

Điều này đặc biệt quan trọng cho các câu hỏi như:

- `Có cho thuê váy cưới không?`
- `Bên mình có nhận lịch cưới vào dịp Tết không ạ?`
- `Cổng hoa này là bên c có sẵn hả`

Các câu này có thể map sang branch dịch vụ nào đó, nhưng bản chất vẫn là:

- cần trả lời trực tiếp trước
- không cần chặn bởi bộ slot đầy đủ của branch đó

## Ví dụ trước và sau cập nhật

### 1. Case policy ngắn

Hiện tại:

```text
User: cọc bao nhiu % ạ
Bot: Dạ anh/chị đã chốt ngày cưới cụ thể chưa ạ?
```

Sau cập nhật:

```text
User: cọc bao nhiu % ạ
Bot: <trả lời policy cọc từ RAG hoặc handoff nếu KB không có dữ liệu>
```

### 2. Case decor / factual question

Hiện tại:

```text
User: Cổng hoa này là bên c có sẵn hả
Bot: Dạ anh/chị đã chốt ngày cưới cụ thể chưa ạ?
```

Sau cập nhật:

```text
User: Cổng hoa này là bên c có sẵn hả
Bot: <trả lời thông tin decor / đối tác setup từ RAG>
```

### 3. Case consultation thật

Hiện tại:

```text
User: Tư vấn gói chụp Pre tại Studio
Bot: Dạ anh/chị muốn concept chụp pre-wedding ở studio theo phong cách gì ạ?
```

Sau cập nhật:

```text
User: Tư vấn gói chụp Pre tại Studio
Bot: Dạ anh/chị muốn concept chụp pre-wedding ở studio theo phong cách gì ạ?
```

Kỳ vọng:

- case consultation tốt hiện tại không bị regression

### 4. Case hỏi giá ngắn

Hiện tại:

```text
User: Hi shop! Cho e xin giá chụp ảnh cổng ạ
Bot: Dạ anh/chị đã chốt ngày cưới cụ thể chưa ạ?
```

Sau cập nhật:

```text
User: Hi shop! Cho e xin giá chụp ảnh cổng ạ
Bot: <trả lời giá / thông tin liên quan nếu KB có dữ liệu; nếu không thì handoff>
```

Nguyên tắc:

- không mặc định bật full wedding day qualification chỉ vì message có chữ
  `ảnh cổng`

## Tác động code dự kiến

Các file nên được cập nhật khi triển khai:

- [app/services/slot_service.py](../app/services/slot_service.py)
  - đổi logic build `missing_slots`
  - tách `blocking_missing_slots` khỏi optional missing slots
  - dùng `_should_skip_missing_slot(...)`

- [app/services/conversation_service.py](../app/services/conversation_service.py)
  - cập nhật `decide_next_action_service(...)`
  - có thể thêm `classify_query_mode(...)`
  - đồng bộ helper tính blocker với `slot_service.py`

- [app/api/v1/response_message.py](../app/api/v1/response_message.py)
  - truyền đủ context cho action policy mới
  - dùng `blocking_missing_slots` thay cho `missing_slots` thuần túy
  - log rõ `query_mode` và `next_action_reason`

- [app/services/branch_service.py](../app/services/branch_service.py)
  - không nhất thiết phải đổi ngay trong phase đầu
  - nhưng cần đảm bảo branch fallback không còn tự động dẫn đến `ask_slot`

- [tests](../tests)
  - bổ sung test cho direct FAQ/policy/giá/decor
  - bổ sung test cho optional slot không chặn `call_rag`
  - bổ sung test cho conditional skip slot

Không nên thay đổi trong phase này:

- contract request tới RAG Brain
- logic builder `question` vừa được chuẩn hóa
- fallback `handoff`
- schema KB hoặc source documents
- intent taxonomy tổng thể

## Checklist implementation

### 1. Chuẩn hóa khái niệm blocker

- Tách `blocking_missing_slots` khỏi optional missing slots
- Chỉ slot `required = true` mới được chặn action
- Áp dụng `_should_skip_missing_slot(...)`

### 2. Bổ sung `query_mode`

- Thêm helper `classify_query_mode(...)`
- Phân biệt ít nhất:
  - `slot_answer`
  - `consultation`
  - `direct_lookup`
- Ưu tiên deterministic logic trong phase đầu

### 3. Cập nhật action router

- `direct_lookup` đi `call_rag` sớm
- `consultation` chỉ `ask_slot` khi còn blocker thực sự
- `slot_answer` tiếp tục flow đang mở
- Không để optional slot chặn `call_rag`

### 4. Giữ tương thích với builder RAG mới

- Nếu đã vào `call_rag`, payload vẫn dùng:
  - `rag_anchor_text`
  - `slot_summary`
  - `conversation_history`
- Không làm direct question mất retrieval anchor

### 5. Bổ sung test tự động

Nên thêm test cho các case:

1. `cọc bao nhiu % ạ` -> `call_rag`, không hỏi `wedding_date`
2. `Cổng hoa này là bên c có sẵn hả` -> `call_rag`
3. `Tư vấn gói chụp Pre tại Studio` -> vẫn `ask_slot`
4. `desired_products_details` trống không chặn `call_rag`
5. `prewedding_outdoor_location` được skip khi khách chỉ chọn studio
6. Khi direct question mà RAG không có dữ liệu -> `handoff`

## Tiêu chí hoàn thành

Được xem là hoàn thành khi:

- agent không còn mặc định hỏi thêm slot cho mọi câu hỏi ngắn dạng FAQ/policy
- direct question có thể đi `call_rag` ngay cả khi state branch còn thiếu slot
- chỉ slot bắt buộc mới chặn consultation flow
- slot optional không còn gây false blocking
- case studio-only không bị hỏi địa điểm ngoại cảnh
- consultation flow tốt hiện tại không bị regression
- vẫn giữ contract và fallback hiện có của RAG

## Ghi chú triển khai

- Đây là bản nâng cấp orchestration, không phải bản sửa dữ liệu KB.
- Nếu KB không có dữ liệu đúng cho một câu direct question, hành vi đúng vẫn có
  thể là `handoff`.
- Gốc vấn đề hiện tại không nằm chủ yếu ở builder RAG, mà ở chỗ:
  - rule action quá cứng
  - blocker slot đang bị tính quá rộng
  - branch context đang vô tình bị dùng như công tắc mở qualification flow
- Nếu muốn giảm rủi ro rollout, có thể triển khai theo 2 phase:
  1. chỉ sửa `blocking_missing_slots` + direct lookup rule
  2. sau đó mới cân nhắc LLM-assisted action selection nếu cần
- Nên log thêm các trường sau để dễ đánh giá sau rollout:
  - `query_mode`
  - `blocking_missing_slots`
  - `optional_missing_slots`
  - `next_action_reason`
- Mục tiêu cuối cùng của bản cập nhật này là:
  - direct question được trả lời như direct question
  - consultation lead được tư vấn như consultation lead
  - hai loại hành vi không còn giẫm chân lên nhau
