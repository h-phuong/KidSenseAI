"""Ghép khung hình với cửa sổ thời gian trên cùng một phiên."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Frame:
    timestamp_ms: int
    ref: str


def frames_in_window(frames: list[Frame], start_ms: int, end_ms: int) -> list[Frame]:
    if not 0 <= start_ms < end_ms:
        raise ValueError("Khoảng thời gian phiên không hợp lệ")
    return sorted(
        (frame for frame in frames if start_ms <= frame.timestamp_ms < end_ms),
        key=lambda frame: frame.timestamp_ms,
    )
