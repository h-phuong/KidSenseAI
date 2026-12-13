# Hệ thống giám sát

Nhánh `monitoring` phụ trách thu âm, lấy khung hình, STT, đồng bộ và đóng gói dữ liệu cho AI Agent. Laptop 1 phát video qua loa và màn hình. Laptop 2 thu qua micro và webcam.

| Đầu việc | Đường dẫn |
|---|---|
| Thu âm và chuẩn hóa | `audio/capture.py`, `audio/preprocessing.py` |
| Phân đoạn và STT | `audio/segmentation.py`, `audio/transcription.py` |
| Thu hình, cắt ROI và lấy mẫu | `video/capture.py`, `video/preprocessing.py` |
| Phiên và điều phối | `session.py`, `pipeline.py`, `config.py` |
| Đồng bộ và đóng gói | `synchronization.py`, `packaging.py` |

Các module thu thiết bị, STT và điều phối đang ở dạng khung triển khai. Mốc phiên, chọn frame và đóng gói mẫu có mã Python và bài kiểm tra. Dữ liệu mẫu sử dụng ảnh tổng hợp, không chứa bản thu từ người dùng.

Từ gốc repo, chạy `python -m unittest discover -s monitoring/tests -v`. Mở [gói JSON mẫu](tests/fixtures/segment-demo-001.json) và [quy ước bàn giao](../docs/contracts/monitoring-to-ai.md) để kiểm tra với người phụ trách AI Agent.
