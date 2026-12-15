# Dataset dùng chung

Bộ khung này ghi cách bàn giao dữ liệu giữa Monitoring, AI Agent và Web. Dữ liệu nguồn và dữ liệu đã xử lý lưu trong kho riêng của nhóm.

- Monitoring chuẩn bị mẫu thu, transcript đối chiếu và gói SegmentPacket. Mẫu kiểm thử riêng đặt tại `monitoring/tests/fixtures/`.
- AI Agent đọc SegmentPacket, chuẩn bị nhãn và đánh giá quyết định. Mẫu kiểm thử riêng đặt tại `ai_agent/tests/fixtures/`.
- Web dùng cảnh báo giả lập trong `web/fixtures/` để kiểm thử.

Sau khi nhóm duyệt, có thể bổ sung `sources.md`, `annotation_guidelines.md` và các mẫu tổng hợp nhỏ vào `samples/`. Liên kết các phần bằng `session_id` và `segment_id`.
