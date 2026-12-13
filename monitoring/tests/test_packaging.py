import json
from pathlib import Path
import unittest

from monitoring.packaging import build_segment
from monitoring.synchronization import Frame

REPO_ROOT = Path(__file__).resolve().parents[2]


class PackagingTests(unittest.TestCase):
    def test_fixture_round_trip_and_frame_reference(self):
        fixture = Path(__file__).parent / "fixtures" / "segment-demo-001.json"
        expected = json.loads(fixture.read_text(encoding="utf-8"))
        fields = {key: value for key, value in expected.items() if key != "frames"}
        frames = [Frame(**item) for item in expected["frames"]]
        self.assertEqual(build_segment(**fields, frames=frames), expected)
        for frame in frames:
            self.assertTrue((REPO_ROOT / frame.ref).is_file())

    def test_no_speech_can_be_packaged_with_missing_video(self):
        packet = build_segment(
            session_id="s1", segment_id="1", start_ms=0, end_ms=5000,
            transcript=None, audio_status="no_speech", video_status="unavailable",
            frames=[],
        )
        self.assertIsNone(packet["transcript"])
        self.assertEqual(packet["frames"], [])
