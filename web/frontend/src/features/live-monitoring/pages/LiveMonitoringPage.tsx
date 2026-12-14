import { Info } from 'lucide-react'

import MonitoringHeader
  from '../components/MonitoringHeader/MonitoringHeader'

import SessionControls
  from '../components/SessionControls/SessionControls'

import LiveMetrics
  from '../components/LiveMetrics/LiveMetrics'

import FrameEvidence
  from '../components/FrameEvidence/FrameEvidence'

import LiveTranscript
  from '../components/LiveTranscript/LiveTranscript'

import AIAnalysis
  from '../components/AIAnalysis/AIAnalysis'

import EventFeed
  from '../components/EventFeed/EventFeed'

import ConnectionStatus
  from '../components/ConnectionStatus/ConnectionStatus'

import {
  useLiveMonitoring,
} from '../hooks/useLiveMonitoring'

import styles from './LiveMonitoringPage.module.css'

export default function LiveMonitoringPage() {
  const monitoring = useLiveMonitoring()

  return (
    <div className={styles.page}>
      <MonitoringHeader
        session={monitoring.session}
      />

      <div className={styles.notice}>
        <Info size={18} />

        <div>
          <strong>Demo Mode</strong>

          <p>
            This workspace generates simulated
            monitoring events every 5 seconds.
            Real monitoring devices and AI Agent
            are not connected yet.
          </p>
        </div>
      </div>

      <SessionControls
        session={monitoring.session}

        canStart={monitoring.canStart}
        canPause={monitoring.canPause}
        canResume={monitoring.canResume}
        canStop={monitoring.canStop}
        canReset={monitoring.canReset}

        onStart={monitoring.startSession}
        onPause={monitoring.pauseSession}
        onResume={monitoring.resumeSession}
        onStop={monitoring.stopSession}
        onReset={monitoring.resetSession}
      />

      <LiveMetrics
        metrics={monitoring.metrics}
      />

      <section
        className={styles.evidenceGrid}
        aria-label="Multimodal monitoring evidence"
      >
        <FrameEvidence
          frame={monitoring.latestFrame}
        />

        <LiveTranscript
          transcripts={monitoring.transcripts}
        />
      </section>

      <section
        className={styles.analysisGrid}
        aria-label="AI analysis and system events"
      >
        <AIAnalysis
          analysis={monitoring.latestAnalysis}
        />

        <EventFeed
          events={monitoring.events}
        />
      </section>

      <ConnectionStatus
        connections={monitoring.connections}
        sessionStatus={monitoring.session.status}
      />

      <footer className={styles.footer}>
        <span>
          KidSense AI — Live Monitoring Workspace
        </span>

        <span>
          Simulation environment v1.0
        </span>
      </footer>
    </div>
  )
}