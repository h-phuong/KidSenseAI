import json
import unittest
from pathlib import Path

from ai_agent import AgentResult, process_segment

FIXTURES = Path(__file__).parent / "fixtures"


def fixture(name):
    return json.loads((FIXTURES / name).read_text(encoding="utf-8"))


class AgentContractSmokeTest(unittest.TestCase):
    def test_text_only_packet_with_simulated_evaluator(self):
        packet = fixture("segment_text_only.json")
        expected = AgentResult(**fixture("alert_expected.json"))
        self.assertEqual(process_segment(packet, lambda _: expected), expected)

    def test_no_evaluator_does_not_emit_an_alert(self):
        self.assertEqual(
            process_segment(fixture("segment_text_only.json")).decision,
            "insufficient_evidence",
        )

    def test_rejects_frame_at_exclusive_end(self):
        packet = fixture("segment_text_only.json")
        packet.update(video_status="ok", frames=[{"timestamp_ms": 14200, "ref": "frame.jpg"}])
        with self.assertRaises(ValueError):
            process_segment(packet)
