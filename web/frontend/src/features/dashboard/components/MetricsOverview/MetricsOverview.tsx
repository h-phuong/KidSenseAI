import {
  Bell,
  ShieldAlert,
  Mail,
  Clock,
  Monitor,
} from 'lucide-react'

import MetricCard from '../MetricCard/MetricCard'

import type {
  DashboardMetrics,
} from '../../types/dashboard.types'

import styles from './MetricsOverview.module.css'

interface MetricsOverviewProps {
  metrics: DashboardMetrics
}

export default function MetricsOverview({
  metrics,
}: MetricsOverviewProps) {
  const hours = Math.floor(
    metrics.monitoringMinutes / 60,
  )

  const minutes =
    metrics.monitoringMinutes % 60

  return (
    <section
      className={styles.grid}
      aria-label="Dashboard key metrics"
    >
      <MetricCard
        label="Total Alerts"
        value={metrics.totalAlerts}
        description="Alerts in selected period"
        icon={Bell}
      />

      <MetricCard
        label="High Risk Alerts"
        value={metrics.highRiskAlerts}
        description="High-risk detections"
        icon={ShieldAlert}
        variant="danger"
      />

      <MetricCard
        label="Unread Alerts"
        value={metrics.unreadAlerts}
        description="Pending review"
        icon={Mail}
        variant="warning"
      />

      <MetricCard
        label="Monitoring Time"
        value={`${hours}h ${minutes}m`}
        description="Total monitoring duration"
        icon={Clock}
      />

      <MetricCard
        label="Connected Devices"
        value={metrics.connectedDevices}
        description="Connected monitoring devices"
        icon={Monitor}
      />
    </section>
  )
}