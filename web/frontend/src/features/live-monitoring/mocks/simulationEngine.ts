import {
  simulationScenarios,
} from './monitoring.mock'

import type {
  SimulationPacket,
  MonitoringEvent,
  MonitoringAlert,
  EventSource,
  EventSeverity,
} from '../types/monitoring.types'

export const SIMULATION_INTERVAL_MS = 5000

export function createSimulationPacket(
  sessionId: string,
  sequence: number,
): SimulationPacket {
  const index =
    (sequence - 1) % simulationScenarios.length

  const scenario = simulationScenarios[index]

  const number =
    String(sequence).padStart(4, '0')

  const segmentId =
    `${sessionId}-SEG-${number}`

  const timestamp =
    new Date().toISOString()

  let eventSequence = 0

  function createEvent(
    source: EventSource,
    severity: EventSeverity,
    message: string,
  ): MonitoringEvent {
    eventSequence += 1

    return {
      id: `${segmentId}-EVENT-${eventSequence}`,
      source,
      severity,
      message,
      timestamp,
      segmentId,
    }
  }

  const events: MonitoringEvent[] = [
    createEvent(
      'monitoring',
      'success',
      `Monitoring segment #${number} received`,
    ),

    createEvent(
      'stt',
      'success',
      'Speech-to-text processing completed',
    ),

    createEvent(
      'ai-agent',
      'info',
      `Simulated AI analysis completed: ${scenario.riskLevel} risk`,
    ),
  ]

  let alert: MonitoringAlert | null = null

  if (scenario.alertTitle) {
    alert = {
      id: `${segmentId}-ALERT`,
      segmentId,

      title: scenario.alertTitle,
      riskLevel: scenario.riskLevel,
      category: scenario.category,

      timestamp,
      reviewed: false,
    }

    events.push(
      createEvent(
        'backend',
        scenario.riskLevel === 'high'
          ? 'danger'
          : 'warning',

        `Simulated alert generated: ${scenario.alertTitle}`,
      ),
    )
  }

  events.push(
    createEvent(
      'website',
      'info',
      'Monitoring interface updated',
    ),
  )

  return {
    transcript: {
      id: `${segmentId}-TRANSCRIPT`,
      segmentId,
      text: scenario.transcript,
      timestamp,
      confidence: scenario.sttConfidence,
      language: 'vi',
    },

    frame: {
      id: `${segmentId}-FRAME`,
      segmentId,
      imageUrl: null,
      timestamp,
      width: 1280,
      height: 720,
      description: scenario.frameDescription,
    },

    analysis: {
      id: `${segmentId}-ANALYSIS`,
      segmentId,
      riskLevel: scenario.riskLevel,
      confidence: scenario.confidence,
      category: scenario.category,
      reason: scenario.reason,
      recommendation: scenario.recommendation,
      timestamp,
      latencyMs: scenario.latencyMs,
    },

    alert,
    events,
  }
}