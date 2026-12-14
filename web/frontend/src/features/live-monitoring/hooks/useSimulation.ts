import { useEffect } from 'react'

import {
  createSimulationPacket,
  SIMULATION_INTERVAL_MS,
} from '../mocks/simulationEngine'

import {
  useMonitoringStore,
} from '../stores/monitoringStore'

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

        const nextSequence =
          state.metrics.processedSegments + 1

        const packet = createSimulationPacket(
          sessionId,
          nextSequence,
        )

        receivePacket(packet)
      },

      SIMULATION_INTERVAL_MS,
    )

    const elapsedTimer = window.setInterval(
      () => {
        incrementElapsed()
      },

      1000,
    )

    return () => {
      window.clearInterval(simulationTimer)
      window.clearInterval(elapsedTimer)
    }
  }, [
    status,
    mode,
    sessionId,
    receivePacket,
    incrementElapsed,
  ])
}