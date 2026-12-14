import { Link } from 'react-router-dom'

import {
  Bell,
  ShieldAlert,
  Mail,
  Monitor,
  Radio,
  ChartNoAxesCombined,
} from 'lucide-react'

import Card from '../../../components/common/Card'
import Badge from '../../../components/common/Badge'

import styles from './DashboardPage.module.css'

const metrics = [
  {
    label: "Today's alerts",
    icon: Bell,
  },
  {
    label: 'High risk alerts',
    icon: ShieldAlert,
  },
  {
    label: 'Unread alerts',
    icon: Mail,
  },
  {
    label: 'Connected devices',
    icon: Monitor,
  },
]

const services = [
  'Monitoring System',
  'AI Agent',
  'Backend API',
  'Database',
]

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>
            KIDSENSE AI / WORKSPACE
          </span>

          <h1>Overview Dashboard</h1>

          <p>
            Monitor content. Understand risks.
            Stay informed.
          </p>
        </div>

        <Link
          to="/live-monitoring"
          className={styles.primaryLink}
        >
          <Radio size={19} />
          Live Monitoring
        </Link>
      </header>

      <div className={styles.notice}>
        <Badge variant="info">
          UI Development
        </Badge>

        <span>
          Monitoring data is not connected yet.
        </span>
      </div>

      <section
        className={styles.metrics}
        aria-label="Monitoring summary"
      >
        {metrics.map((metric) => {
          const Icon = metric.icon

          return (
            <Card key={metric.label}>
              <div className={styles.metricLabel}>
                <span className={styles.metricIcon}>
                  <Icon size={19} />
                </span>

                {metric.label}
              </div>

              <strong className={styles.metricValue}>
                —
              </strong>

              <p className={styles.muted}>
                Awaiting data
              </p>
            </Card>
          )
        })}
      </section>

      <section className={styles.mainGrid}>
        <Card>
          <h2>Risk Activity</h2>

          <div className={styles.empty}>
            <ChartNoAxesCombined size={38} />

            <strong>Awaiting monitoring data</strong>

            <p>
              Risk activity will appear after the
              monitoring pipeline is connected.
            </p>
          </div>
        </Card>

        <Card>
          <h2>System Pipeline</h2>

          <div className={styles.services}>
            {services.map((service) => (
              <div
                key={service}
                className={styles.service}
              >
                <span>{service}</span>

                <Badge variant="unknown">
                  Unknown
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Card>
        <div className={styles.cardHeader}>
          <h2>Recent Alerts</h2>

          <Link
            to="/alerts"
            className={styles.textLink}
          >
            View all alerts
          </Link>
        </div>

        <div className={styles.empty}>
          <Bell size={30} />

          <strong>No alert data available</strong>

          <p>
            Alerts will appear here when the
            AI Agent integration is ready.
          </p>
        </div>
      </Card>
    </div>
  )
}