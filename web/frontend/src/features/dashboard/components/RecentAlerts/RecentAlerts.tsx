import { Link } from 'react-router-dom'

import {
  ShieldAlert,
  ChevronRight,
  ArrowUpRight,
  Bell,
} from 'lucide-react'

import Card from '../../../../components/common/Card'
import Badge from '../../../../components/common/Badge'

import type {
  DashboardAlert,
  RiskLevel,
} from '../../types/dashboard.types'

import styles from './RecentAlerts.module.css'

interface RecentAlertsProps {
  alerts: DashboardAlert[]
}

const riskLabels: Record<RiskLevel, string> = {
  low: 'Low Risk',
  medium: 'Medium Risk',
  high: 'High Risk',
  unknown: 'Unknown',
}

function formatTimestamp(timestamp: string) {
  const date = new Date(timestamp)

  if (Number.isNaN(date.getTime())) {
    return 'Unknown time'
  }

  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: 'short',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(date)
}

export default function RecentAlerts({
  alerts,
}: RecentAlertsProps) {
  const recentAlerts = [...alerts]
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() -
        new Date(a.timestamp).getTime(),
    )
    .slice(0, 5)

  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <div>
          <h2>Recent Alerts</h2>

          <p>
            Latest flagged content
          </p>
        </div>

        <Link
          to="/alerts"
          className={styles.viewAll}
        >
          View all
          <ArrowUpRight size={15} />
        </Link>
      </header>

      {recentAlerts.length === 0 ? (
        <div className={styles.empty}>
          <Bell size={30} />
          <p>No alert data available.</p>
        </div>
      ) : (
        <div className={styles.list}>
          {recentAlerts.map((alert) => (
            <Link
              key={alert.id}
              to={`/alerts/${encodeURIComponent(alert.id)}`}
              className={styles.alert}
            >
              <div
                className={[
                  styles.icon,
                  styles[alert.riskLevel],
                ].join(' ')}
              >
                <ShieldAlert size={20} />
              </div>

              <div className={styles.content}>
                <div className={styles.titleRow}>
                  <strong>{alert.title}</strong>

                  {!alert.reviewed && (
                    <span
                      className={styles.unread}
                      title="Unread alert"
                      aria-label="Unread alert"
                    />
                  )}
                </div>

                <span className={styles.metadata}>
                  {alert.category}
                  {' · '}
                  {formatTimestamp(alert.timestamp)}
                </span>
              </div>

              <Badge variant={alert.riskLevel}>
                {riskLabels[alert.riskLevel]}
              </Badge>

              <ChevronRight
                className={styles.arrow}
                size={18}
              />
            </Link>
          ))}
        </div>
      )}
    </Card>
  )
}