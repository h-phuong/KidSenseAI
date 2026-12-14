import {
  Bell,
  ShieldAlert,
  Clock,
  CheckCircle,
} from 'lucide-react'

import Card from '../../../../components/common/Card'

import type {
  AlertStatistics as Statistics,
} from '../../types/alert.types'

import styles from '../AlertComponents.module.css'

interface AlertStatisticsProps {
  statistics: Statistics
}

export default function AlertStatistics({
  statistics,
}: AlertStatisticsProps) {
  const items = [
    {
      label: 'Total Alerts',
      value: statistics.total,
      description: 'All captured alerts',
      icon: Bell,
      variant: 'normal',
    },
    {
      label: 'High Risk Alerts',
      value: statistics.highRisk,
      description: 'High-risk detections',
      icon: ShieldAlert,
      variant: 'danger',
    },
    {
      label: 'Pending Review',
      value: statistics.pending,
      description: 'Awaiting decision',
      icon: Clock,
      variant: 'warning',
    },
    {
      label: 'Reviewed',
      value: statistics.reviewed,
      description: 'Reviewed by user',
      icon: CheckCircle,
      variant: 'success',
    },
  ]

  return (
    <section
      className={styles.statistics}
      aria-label="Alert statistics"
    >
      {items.map((item) => {
        const Icon = item.icon

        return (
          <Card
            key={item.label}
            className={styles.metric}
          >
            <div className={styles.metricLabel}>
              <div
                className={[
                  styles.metricIcon,
                  styles[item.variant],
                ].join(' ')}
              >
                <Icon size={20} />
              </div>

              <span>{item.label}</span>
            </div>

            <strong
              className={[
                styles.metricValue,
                styles[item.variant],
              ].join(' ')}
            >
              {item.value}
            </strong>

            <small>{item.description}</small>
          </Card>
        )
      })}
    </section>
  )
}