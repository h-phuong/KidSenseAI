"""Mốc thời gian tương đối của một phiên giám sát."""

from dataclasses import dataclass, field
from time import monotonic_ns
from uuid import uuid4


@dataclass(frozen=True)
class Session:
    session_id: str = field(default_factory=lambda: uuid4().hex)
    started_ns: int = field(default_factory=monotonic_ns)

    def elapsed_ms(self) -> int:
        return (monotonic_ns() - self.started_ns) // 1_000_000
