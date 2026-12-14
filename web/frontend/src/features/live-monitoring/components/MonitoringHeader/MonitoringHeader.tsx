import { Radio } from 'lucide-react'

import Badge from '../../../../components/common/Badge'

import type {
  MonitoringSession,
} from '../../types/monitoring.types'

import styles from './MonitoringHeader.module.css'

interface MonitoringHeaderProps {
  session: MonitoringSession
}

export default function MonitoringHeader({
  session,
}: MonitoringHeaderProps) {
  return (
    <header className={styles.header}>
      <div>
        <span className={styles.eyebrow}>
          KIDSENSE AI / MONITORING WORKSPACE
        </span>

        <h1>Live Monitoring</h1>

        <p>
          Realtime multimodal monitoring
          and AI analysis workspace.
        </p>
      </div>

      <div className={styles.mode}>
        <Radio size={20} />

        <Badge variant="info">
          {session.mode === 'demo'
            ? 'Demo Mode'
            : 'Live Mode'}
        </Badge>
      </div>
    </header>
  )
}