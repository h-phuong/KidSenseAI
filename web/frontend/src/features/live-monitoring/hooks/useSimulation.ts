import { useEffect } from 'react'

import {
  createSimulationPacket,
  SIMULATION_INTERVAL_MS,
} from '../mocks/simulationEngine'

import {
  useMonitoringStore,
} from '../stores/monitoringStore'

import {
  useAlertStore,
} from '../../alerts/stores/alertStore'

export function useSimulation() {
  const sessionId = useMonitoringStore(
    (state) => state.session.id,
  )

  const status = useMonitoringStore(
    (state) => state.session.status,
  )

  const mode = useMonitoringStore(
    (state) => state.session.mode,
  )

  const receivePacket = useMonitoringStore(
    (state) => state.receivePacket,
  )

  const incrementElapsed = useMonitoringStore(
    (state) => state.incrementElapsed,
  )

  const captureAlert = useAlertStore(
    (state) => state.captureAlert,
  )

  useEffect(() => {
    if (
      status !== 'running' ||
      mode !== 'demo' ||
      !sessionId
    ) {
      return
    }

    const simulationTimer = window.setInterval(
      () => {
        const state =
          useMonitoringStore.getState()

        if (
          state.session.status !== 'running' ||
          state.session.id !== sessionId
        ) {
          return
        }

        const previousCount =
          state.metrics.processedSegments

        const nextSequence =
          previousCount + 1

        const packet = createSimulationPacket(
          sessionId,
          nextSequence,
        )

        // Update Live Monitoring.
        receivePacket(packet)

        const updatedState =
          useMonitoringStore.getState()

        const packetAccepted =
          updatedState.session.id === sessionId &&
          updatedState.metrics.processedSegments ===
            previousCount + 1

        // Archive evidence only when the packet
        // was successfully accepted.
        if (
          packetAccepted &&
          packet.alert
        ) {
          captureAlert(
            packet,
            updatedState.session,
          )
        }
      },

      SIMULATION_INTERVAL_MS,
    )

    const elapsedTimer = window.setInterval(
      () => {
        const state =
          useMonitoringStore.getState()

        if (
          state.session.status === 'running' &&
          state.session.id === sessionId
        ) {
          incrementElapsed()
        }
      },

      1000,
    )

    return () => {
      window.clearInterval(
        simulationTimer,
      )

      window.clearInterval(
        elapsedTimer,
      )
    }
  }, [
    status,
    mode,
    sessionId,
    receivePacket,
    incrementElapsed,
    captureAlert,
  ])
}