import unittest

from monitoring.synchronization import Frame, frames_in_window


class SynchronizationTests(unittest.TestCase):
    def test_window_includes_start_and_excludes_end(self):
        frames = [Frame(20, "later.jpg"), Frame(15, "middle.jpg"), Frame(10, "start.jpg")]
        selected = frames_in_window(frames, 10, 20)
        self.assertEqual([frame.timestamp_ms for frame in selected], [10, 15])

    def test_rejects_invalid_window(self):
        with self.assertRaises(ValueError):
            frames_in_window([], 20, 10)
