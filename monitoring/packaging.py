"""Tạo gói dữ liệu theo quy ước monitoring-to-ai."""

from dataclasses import asdict
from .synchronization import Frame, frames_in_window


def build_segment(
    *, session_id: str, segment_id: str, start_ms: int, end_ms: int,
    transcript: str | None, audio_status: str, video_status: str,
    frames: list[Frame],
) -> dict:
    if not session_id.strip() or not segment_id.strip():
        raise ValueError("Cần mã phiên và mã đoạn")
    if audio_status not in {"ok", "no_speech", "unavailable", "stt_error"}:
        raise ValueError("Trạng thái audio không hợp lệ")
    if video_status not in {"ok", "unavailable"}:
        raise ValueError("Trạng thái video không hợp lệ")
    if audio_status == "ok":
        if not isinstance(transcript, str) or not transcript.strip():
            raise ValueError("Audio ok cần transcript")
    elif transcript is not None:
        raise ValueError("Transcript phải là null khi không có kết quả STT")
    selected = frames_in_window(frames, start_ms, end_ms)
    if (video_status == "ok") != bool(selected):
        raise ValueError("Trạng thái video phải khớp với frame trong cửa sổ")
    if any(not frame.ref.strip() for frame in selected):
        raise ValueError("Frame cần có tham chiếu ảnh")
    return {
        "session_id": session_id, "segment_id": segment_id,
        "start_ms": start_ms, "end_ms": end_ms,
        "audio_status": audio_status, "video_status": video_status,
        "transcript": transcript, "frames": [asdict(frame) for frame in selected],
    }
