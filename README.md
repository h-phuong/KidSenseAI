# KidSenseAI
KidSense AI – Hệ thống AI Agent đa phương thức hỗ trợ giám sát, phân tích và cảnh báo nội dung video không phù hợp với trẻ em.


## Phân công theo nhánh

| Nhánh | Phần phụ trách | Đường dẫn |
| --- | --- | --- |
| `monitoring` | Hệ thống giám sát | [monitoring/](monitoring/) và [gói dữ liệu gửi AI](docs/contracts/monitoring-to-ai.md) |
| `ai-agent` | AI & AI Agent | [ai_agent/](ai_agent/) và [cảnh báo gửi Backend](docs/contracts/ai-to-backend.md) |
| `web-app` | Website demo và kiểm thử, chuẩn bị UI Mobile App | [web/backend/](web/backend/), [web/frontend/](web/frontend/) và [mobile_ui/](mobile_ui/) |

## Cách phối hợp

1. Cập nhật nhánh phụ trách từ `main` trước khi bắt đầu đầu việc.
2. Làm việc trong đường dẫn được giao và mở Pull Request về `main`. Ghi rõ nội dung thay đổi, cách kiểm tra và phần liên quan.
3. Bên gửi cập nhật tài liệu giao tiếp và bên nhận rà soát trên Pull Request. Người tổng hợp cập nhật README gốc, `.gitignore` và [kiến trúc chung](docs/architecture.md) khi nhóm thống nhất.
4. Sau khi rà soát, gộp Pull Request vào `main` để dùng cho demo và báo cáo.
