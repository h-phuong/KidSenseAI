"""Validate the Monitoring-to-Agent packet contract."""

from collections.abc import Mapping


def validate_segment(packet: Mapping) -> None:
    for key in ("session_id", "segment_id"):
        if not isinstance(packet.get(key), str) or not packet[key].strip():
            raise ValueError(f"{key} must be a non-empty string")
    start, end = packet.get("start_ms"), packet.get("end_ms")
    if type(start) is not int or type(end) is not int or not 0 <= start < end:
        raise ValueError("Expected 0 <= start_ms < end_ms")
    audio = packet.get("audio_status")
    if audio not in ("ok", "no_speech", "unavailable", "stt_error"):
        raise ValueError("Invalid audio_status")
    if "transcript" not in packet:
        raise ValueError("transcript is required")
    transcript = packet["transcript"]
    if audio == "ok":
        if not isinstance(transcript, str) or not transcript.strip():
            raise ValueError("audio_status ok requires a transcript")
    elif transcript is not None:
        raise ValueError("Unavailable speech requires a null transcript")
    frames = packet.get("frames")
    video = packet.get("video_status")
    if video not in ("ok", "unavailable") or not isinstance(frames, list):
        raise ValueError("Invalid video_status or frames")
    if (video == "ok") != bool(frames):
        raise ValueError("video_status does not match frames")
    for frame in frames:
        if not isinstance(frame, Mapping):
            raise ValueError("Each frame must be an object")
        time = frame.get("timestamp_ms")
        ref = frame.get("ref")
        if type(time) is not int or not start <= time < end:
            raise ValueError("Frame timestamp is outside the segment")
        if not isinstance(ref, str) or not ref.strip():
            raise ValueError("Frame ref is required")
