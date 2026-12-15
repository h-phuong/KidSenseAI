# KidSenseAI

KidSense AI – Hệ thống AI Agent đa phương thức hỗ trợ giám sát, phân tích và cảnh báo nội dung video không phù hợp với trẻ em.

## Cấu trúc và phân công

`main` giữ bộ khung chung và nhận phần đã được nhóm duyệt qua Pull Request. Mỗi nhánh phụ triển khai chi tiết trong đường dẫn do thành viên phụ trách. Các thư mục khung có thể xuất hiện ở nhiều nhánh do cùng xuất phát từ `main`.

| Nhánh | Phần phụ trách | Đường dẫn triển khai |
| --- | --- | --- |
| `monitoring` | Hệ thống giám sát, thu dữ liệu và STT | `monitoring/` |
| `ai-agent` | Phân tích đa phương thức và quyết định cảnh báo | `ai_agent/` |
| `web-app` | Backend, Website demo và thiết kế Mobile UI | `web/backend/`, `web/frontend/`, `mobile_ui/` |

- [Tài liệu đề tài](docs/project%20context/)
- [Quy ước dataset dùng chung](datasets/README.md)

## Cách phối hợp

1. Cập nhật nhánh phụ trách từ `main` trước khi bắt đầu đầu việc.
2. Mở Pull Request về `main` khi phần việc sẵn sàng. Ghi rõ thay đổi, cách kiểm thử và phần liên quan.
3. Hợp đồng dữ liệu liên nhánh do bên gửi chuẩn bị, bên nhận rà soát. Sau khi thống nhất, gộp bản được duyệt vào `docs/contracts/`.
4. Theo dõi mẫu kiểm thử riêng trong phần phụ trách. Khi cần chia sẻ dữ liệu giữa các phần, ghi nguồn và quy ước ở `datasets/`.
