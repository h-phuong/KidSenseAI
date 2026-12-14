import { Link } from 'react-router-dom'

import {
  Tv,
  Clock,
  Layers,
  Radio,
  ArrowRight,
} from 'lucide-react'

import Card from '../../../../components/common/Card'

import type {
  MonitoringSummary as MonitoringSummaryData,
} from '../../types/dashboard.types'

import styles from './MonitoringSummary.module.css'

interface MonitoringSummaryProps {
  data: MonitoringSummaryData
}

const statusLabels = {
  active: 'Active',
  idle: 'Idle',
  stopped: 'Stopped',
}

export default function MonitoringSummary({
  data,
}: MonitoringSummaryProps) {
  const hours =
    Math.floor(data.durationMinutes / 60)

  const minutes =
    data.durationMinutes % 60

  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <h2>Monitoring Summary</h2>

        <p>Current monitoring session</p>
      </header>

      <div className={styles.session}>
        <div className={styles.device}>
          <div className={styles.deviceIcon}>
            <Tv size={26} />
          </div>

          <div className={styles.deviceInfo}>
            <strong>{data.deviceName}</strong>
            <span>{data.sessionId}</span>
          </div>

          <span
            className={[
              styles.sessionStatus,
              styles[data.status],
            ].join(' ')}
          >
            <span className={styles.dot} />

            {statusLabels[data.status]}
          </span>
        </div>

        <div className={styles.metrics}>
          <div className={styles.metric}>
            <span>
              <Clock size={15} />
              Duration
            </span>

            <strong>
              {hours}h {minutes}m
            </strong>
          </div>

          <div className={styles.metric}>
            <span>
              <Layers size={15} />
              Segments
            </span>

            <strong>
              {data.processedSegments}
            </strong>
          </div>
        </div>
      </div>

      <Link
        to="/live-monitoring"
        className={styles.link}
      >
        <Radio size={18} />

        <span>View Live Monitoring</span>

        <ArrowRight size={18} />
      </Link>
    </Card>
  )
}