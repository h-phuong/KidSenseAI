import {
  Clock,
  Layers,
  Bell,
  ShieldAlert,
  Timer,
} from 'lucide-react'

import Card from '../../../../components/common/Card'

import type {
  MonitoringMetrics,
} from '../../types/monitoring.types'

import {
  formatDuration,
  formatLatency,
} from '../../utils/formatters'

import styles from './LiveMetrics.module.css'

interface LiveMetricsProps {
  metrics: MonitoringMetrics
}

export default function LiveMetrics({
  metrics,
}: LiveMetricsProps) {
  const items = [
    {
      label: 'Session Duration',
      value: formatDuration(metrics.elapsedSeconds),
      icon: Clock,
      danger: false,
    },
    {
      label: 'Processed Segments',
      value: metrics.processedSegments,
      icon: Layers,
      danger: false,
    },
    {
      label: 'Total AI Alerts',
      value: metrics.totalAlerts,
      icon: Bell,
      danger: false,
    },
    {
      label: 'High Risk Alerts',
      value: metrics.highRiskAlerts,
      icon: ShieldAlert,
      danger: true,
    },
    {
      label: 'Average Latency',
      value: formatLatency(metrics.averageLatencyMs),
      icon: Timer,
      danger: false,
    },
  ]

  return (
    <section
      className={styles.grid}
      aria-label="Live monitoring metrics"
    >
      {items.map((item) => {
        const Icon = item.icon

        return (
          <Card
            key={item.label}
            className={styles.metric}
          >
            <div className={styles.label}>
              <div className={styles.icon}>
                <Icon size={19} />
              </div>

              <span>{item.label}</span>
            </div>

            <strong
              className={[
                styles.value,
                item.danger ? styles.danger : '',
              ].join(' ')}
            >
              {item.value}
            </strong>

            <small>Current demo session</small>
          </Card>
        )
      })}
    </section>
  )
}