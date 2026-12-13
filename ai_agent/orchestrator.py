"""Coordinate validation and an optional analysis implementation."""

from collections.abc import Callable, Mapping
from dataclasses import dataclass
from typing import Literal

from .input_validation import validate_segment

Decision = Literal["alert", "no_alert", "insufficient_evidence"]


@dataclass(frozen=True)
class AgentResult:
    decision: Decision
    reason: str


def process_segment(
    packet: Mapping, evaluator: Callable[[Mapping], AgentResult] | None = None
) -> AgentResult:
    validate_segment(packet)
    if packet["transcript"] is None and not packet["frames"]:
        return AgentResult("insufficient_evidence", "No usable transcript or frame")
    if evaluator is None:
        return AgentResult("insufficient_evidence", "Analysis module not configured")
    return evaluator(packet)
