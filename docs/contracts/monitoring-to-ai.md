# Bàn giao dữ liệu từ Hệ thống giám sát sang AI Agent

Hệ thống giám sát chạy STT trên Laptop 2 và tạo gói. AI Agent đọc gói, phân tích lời thoại và hình ảnh, sau đó quyết định cảnh báo. Người phụ trách `monitoring` cập nhật tài liệu. Người phụ trách `ai-agent` rà soát.

## Gói dữ liệu đề xuất cho bản demo

| Trường | Kiểu và cách dùng |
|---|---|
| `session_id`, `segment_id` | Chuỗi. Cặp mã xác định một đoạn trong phiên. |
| `start_ms`, `end_ms` | Số nguyên mili giây từ đầu phiên, với `0 <= start_ms < end_ms`. |
| `audio_status` | `ok`, `no_speech`, `unavailable` hoặc `stt_error`. |
| `transcript` | Chuỗi có nội dung khi audio là `ok`, hoặc `null` ở các trạng thái audio còn lại. |
| `video_status` | `ok` khi có frame trong cửa sổ. `unavailable` khi cửa sổ thiếu frame. |
| `frames` | Danh sách frame. Mỗi frame có `timestamp_ms` và `ref`. Dùng danh sách rỗng nếu thiếu frame. |

AI Agent kiểm tra cùng cặp mã phiên và đoạn. Với mỗi frame, kiểm tra `start_ms <= timestamp_ms < end_ms` và mở được ảnh bằng `ref`. Monitoring chọn frame cùng phiên trước khi đóng gói. Nếu mốc bắt đầu audio là 12000 ms và STT trả 500–2200 ms trong mẫu thu, cửa sổ lời thoại là 12500–14200 ms từ đầu phiên.

Khi không có lời thoại, Monitoring vẫn có thể bàn giao cửa sổ hình ảnh để Agent phân tích. Trạng thái `no_speech` cho biết đã thu âm và không phát hiện lời nói. Hai trạng thái `unavailable` và `stt_error` lần lượt chỉ thiếu dữ liệu thu và lỗi nhận dạng.

## Phối hợp kiểm thử

Mở [gói JSON mẫu](../../monitoring/tests/fixtures/segment-demo-001.json) và ảnh theo `ref`, tính từ gốc repo. Gói mẫu dùng ảnh tổng hợp. Hai bên cần duyệt cách phân giải tham chiếu và thời gian giữ ảnh thu thật trước khi chạy tích hợp. Có thể kiểm thử luồng thiếu hình bằng cách đặt `video_status` thành `unavailable` và `frames` thành `[]`.
