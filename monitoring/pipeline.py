"""GS-08 và GS-10: điều phối phiên, thiết bị và các worker.

Dùng một Session cho cả hai luồng. Tách thu nhận và suy luận bằng hàng
đợi giới hạn. Ghi rõ khoảng bị mất khi thiết bị gián đoạn hoặc quá tải.
"""
