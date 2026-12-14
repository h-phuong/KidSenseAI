import {
  useMonitoringStore,
} from '../stores/monitoringStore'

export function useLiveMonitoring() {
  const session = useMonitoringStore(
    (state) => state.session,
  )

  const metrics = useMonitoringStore(
    (state) => state.metrics,
  )

  const transcripts = useMonitoringStore(
    (state) => state.transcripts,
  )

  const frames = useMonitoringStore(
    (state) => state.frames,
  )

  const alerts = useMonitoringStore(
    (state) => state.alerts,
  )

  const events = useMonitoringStore(
    (state) => state.events,
  )

  const latestAnalysis = useMonitoringStore(
    (state) => state.latestAnalysis,
  )

  const connections = useMonitoringStore(
    (state) => state.connections,
  )

  const startSession = useMonitoringStore(
    (state) => state.startSession,
  )

  const pauseSession = useMonitoringStore(
    (state) => state.pauseSession,
  )

  const resumeSession = useMonitoringStore(
    (state) => state.resumeSession,
  )

  const stopSession = useMonitoringStore(
    (state) => state.stopSession,
  )

  const resetSession = useMonitoringStore(
    (state) => state.resetSession,
  )

  const isRunning =
    session.status === 'running'

  const isPaused =
    session.status === 'paused'

  const isStopped =
    session.status === 'stopped'

  const isIdle =
    session.status === 'idle'

  return {
    session,
    metrics,

    transcripts,
    frames,
    alerts,
    events,

    latestAnalysis,
    connections,

    latestFrame: frames[0] ?? null,

    latestTranscript:
      transcripts[0] ?? null,

    isRunning,
    isPaused,
    isStopped,
    isIdle,

    canStart: isIdle || isStopped,
    canPause: isRunning,
    canResume: isPaused,
    canStop: isRunning || isPaused,
    canReset: isIdle || isStopped,

    startSession,
    pauseSession,
    resumeSession,
    stopSession,
    resetSession,
  }
}