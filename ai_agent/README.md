# AI & AI Agent

Nhánh `ai-agent`. Agent nhận SegmentPacket từ Monitoring trên Laptop 2, kiểm tra mốc thời gian và trả về một quyết định. Bản khung dùng bộ phân tích giả lập do bên gọi truyền vào; các bộ phân tích NLP, Vision và kết nối Backend sẽ triển khai tiếp.

Điểm gọi: `process_segment(packet, evaluator=None)`. Chạy kiểm thử từ gốc repo với `python -m unittest discover -s ai_agent/tests`.
