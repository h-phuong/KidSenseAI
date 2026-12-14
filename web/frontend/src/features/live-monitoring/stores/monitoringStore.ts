import { create } from 'zustand'

import type {
  MonitoringSession,
  MonitoringMetrics,
  MonitoringEvent,
  MonitoringAlert,
  TranscriptSegment,
  FrameEvidence,
  AIAnalysis,
  ServiceConnection,
  SimulationPacket,
} from '../types/monitoring.types'

interface MonitoringState {
  session: MonitoringSession
  metrics: MonitoringMetrics

  transcripts: TranscriptSegment[]
  frames: FrameEvidence[]
  alerts: MonitoringAlert[]
  events: MonitoringEvent[]

  latestAnalysis: AIAnalysis | null

  connections: ServiceConnection[]

  startSession: () => void
  pauseSession: () => void
  resumeSession: () => void
  stopSession: () => void
  resetSession: () => void

  incrementElapsed: () => void

  receivePacket: (
    packet: SimulationPacket,
  ) => void
}

function createInitialSession(): MonitoringSession {
  return {
    id: '',
    deviceName: 'Living Room TV',
    mode: 'demo',
    status: 'idle',
    startedAt: null,
    endedAt: null,
  }
}

function createInitialMetrics(): MonitoringMetrics {
  return {
    processedSegments: 0,
    totalAlerts: 0,
    highRiskAlerts: 0,
    processingLatencyMs: 0,
    averageLatencyMs: 0,
    elapsedSeconds: 0,
  }
}

function createConnections(
  active = false,
): ServiceConnection[] {
  return [
    {
      id: 'monitoring',
      name: 'Monitoring System',
      status: active ? 'online' : 'unknown',
    },
    {
      id: 'stt',
      name: 'STT Engine',
      status: active ? 'online' : 'unknown',
    },
    {
      id: 'ai-agent',
      name: 'AI Agent',
      status: active ? 'online' : 'unknown',
    },
    {
      id: 'backend',
      name: 'Backend API',
      status: active ? 'online' : 'unknown',
    },
    {
      id: 'website',
      name: 'Website',
      status: active ? 'online' : 'unknown',
    },
  ]
}

function createSystemEvent(
  message: string,
): MonitoringEvent {
  return {
    id: crypto.randomUUID(),
    source: 'system',
    severity: 'info',
    message,
    timestamp: new Date().toISOString(),
  }
}

export const useMonitoringStore =
  create<MonitoringState>((set) => ({
    session: createInitialSession(),
    metrics: createInitialMetrics(),

    transcripts: [],
    frames: [],
    alerts: [],
    events: [],

    latestAnalysis: null,
    connections: createConnections(),

    startSession: () =>
      set((state) => {
        if (
          state.session.status === 'running' ||
          state.session.status === 'paused'
        ) {
          return state
        }

        return {
          session: {
            id: `DEMO-${crypto.randomUUID()}`,
            deviceName: 'Living Room TV',
            mode: 'demo',
            status: 'running',
            startedAt: new Date().toISOString(),
            endedAt: null,
          },

          metrics: createInitialMetrics(),

          transcripts: [],
          frames: [],
          alerts: [],

          latestAnalysis: null,

          events: [
            createSystemEvent(
              'Simulation session started',
            ),
          ],

          connections: createConnections(true),
        }
      }),

    pauseSession: () =>
      set((state) => {
        if (state.session.status !== 'running') {
          return state
        }

        return {
          session: {
            ...state.session,
            status: 'paused',
          },

          events: [
            createSystemEvent('Simulation paused'),
            ...state.events,
          ].slice(0, 200),
        }
      }),

    resumeSession: () =>
      set((state) => {
        if (state.session.status !== 'paused') {
          return state
        }

        return {
          session: {
            ...state.session,
            status: 'running',
          },

          events: [
            createSystemEvent('Simulation resumed'),
            ...state.events,
          ].slice(0, 200),
        }
      }),

    stopSession: () =>
      set((state) => {
        if (
          state.session.status !== 'running' &&
          state.session.status !== 'paused'
        ) {
          return state
        }

        return {
          session: {
            ...state.session,
            status: 'stopped',
            endedAt: new Date().toISOString(),
          },

          connections: createConnections(),

          events: [
            createSystemEvent('Simulation stopped'),
            ...state.events,
          ].slice(0, 200),
        }
      }),

    resetSession: () =>
      set((state) => {
        if (
          state.session.status === 'running' ||
          state.session.status === 'paused'
        ) {
          return state
        }

        return {
          session: createInitialSession(),
          metrics: createInitialMetrics(),

          transcripts: [],
          frames: [],
          alerts: [],
          events: [],

          latestAnalysis: null,

          connections: createConnections(),
        }
      }),

    incrementElapsed: () =>
      set((state) => {
        if (state.session.status !== 'running') {
          return state
        }

        return {
          metrics: {
            ...state.metrics,

            elapsedSeconds:
              state.metrics.elapsedSeconds + 1,
          },
        }
      }),

    receivePacket: (packet) =>
      set((state) => {
        if (state.session.status !== 'running') {
          return state
        }

        const duplicate =
          state.transcripts.some(
            (item) =>
              item.segmentId ===
              packet.transcript.segmentId,
          )

        if (duplicate) {
          return state
        }

        const processedSegments =
          state.metrics.processedSegments + 1

        const latency =
          packet.analysis.latencyMs

        const averageLatencyMs =
          (
            state.metrics.averageLatencyMs *
            state.metrics.processedSegments +
            latency
          ) / processedSegments

        return {
          transcripts: [
            packet.transcript,
            ...state.transcripts,
          ].slice(0, 100),

          frames: [
            packet.frame,
            ...state.frames,
          ].slice(0, 30),

          latestAnalysis: packet.analysis,

          alerts: packet.alert
            ? [
                packet.alert,
                ...state.alerts,
              ].slice(0, 100)
            : state.alerts,

          events: [
            ...[...packet.events].reverse(),
            ...state.events,
          ].slice(0, 200),

          metrics: {
            ...state.metrics,

            processedSegments,

            totalAlerts:
              state.metrics.totalAlerts +
              (packet.alert ? 1 : 0),

            highRiskAlerts:
              state.metrics.highRiskAlerts +
              (
                packet.alert?.riskLevel === 'high'
                  ? 1
                  : 0
              ),

            processingLatencyMs: latency,
            averageLatencyMs,
          },
        }
      }),
  }))