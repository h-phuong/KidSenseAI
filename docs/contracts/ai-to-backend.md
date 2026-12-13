# Cảnh báo từ AI Agent sang Backend

Trạng thái: bản đề xuất để Website rà soát. AI Agent cập nhật, Website kiểm tra và phản hồi.

Chỉ gửi khi quyết định là `alert`. `event_id` do Agent tạo và giữ nguyên khi gửi lại. Backend tra theo `event_id` để tránh tạo trùng và trả `alert_id` do Backend cấp. Backend phát cập nhật sau khi lưu thành công.

| Trường | Định nghĩa đề xuất |
| --- | --- |
| event_id | Chuỗi định danh sự kiện của Agent |
| session_id, segment_id | Giữ nguyên định danh từ SegmentPacket |
| start_ms, end_ms | Cửa sổ mili giây từ đầu phiên Laptop 2, dùng khoảng nửa mở |
| risk_level | low, medium hoặc high |
| reason | Mô tả ngắn về lý do cảnh báo |
| evidence | Danh sách bằng chứng với kind, timestamp_ms và transcript text hoặc frame ref |

Hai bên cần duyệt cú pháp route, mã phản hồi và cách Backend nhận hoặc phân giải ảnh từ Laptop 2. Không dùng đường dẫn cục bộ của Laptop 2 làm đường dẫn hiển thị trực tiếp trên laptop khác.
