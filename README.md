# KidSenseAI

KidSense AI – Hệ thống AI Agent đa phương thức hỗ trợ giám sát, phân tích và cảnh báo nội dung video không phù hợp với trẻ em.

## Cấu trúc và phân công

`main` giữ bộ khung chung và nhận phần đã được nhóm duyệt qua Pull Request. Mỗi nhánh phụ triển khai chi tiết trong đường dẫn do thành viên phụ trách. Các thư mục khung có thể xuất hiện ở nhiều nhánh do cùng xuất phát từ `main`.

| Nhánh | Phần phụ trách | Đường dẫn triển khai |
| --- | --- | --- |
| `monitoring` | Hệ thống giám sát, thu dữ liệu và STT | `monitoring/` |
| `ai-agent` | Phân tích đa phương thức và quyết định cảnh báo | `ai_agent/` |
| `web-app` | Backend, Website demo và thiết kế Mobile UI | `web/backend/`, `web/frontend/`, `mobile_ui/` |
