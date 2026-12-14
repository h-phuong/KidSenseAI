import { Link } from 'react-router-dom'
import {
  CalendarDays,
  RefreshCw,
  Radio,
} from 'lucide-react'

import type {
  DashboardPeriod,
} from '../../types/dashboard.types'

import styles from './DashboardHeader.module.css'

interface DashboardHeaderProps {
  period: DashboardPeriod
  loading: boolean
  onPeriodChange: (period: DashboardPeriod) => void
  onRefresh: () => void
}

export default function DashboardHeader({
  period,
  loading,
  onPeriodChange,
  onRefresh,
}: DashboardHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.heading}>
        <span className={styles.eyebrow}>
          KIDSENSE AI / WORKSPACE
        </span>

        <h1>Overview Dashboard</h1>

        <p>
          Monitor content. Understand risks.
          Stay informed.
        </p>
      </div>

      <div className={styles.actions}>
        <div className={styles.filter}>
          <CalendarDays size={18} />

          <select
            value={period}
            aria-label="Dashboard time period"
            disabled={loading}
            onChange={(event) =>
              onPeriodChange(
                event.target.value as DashboardPeriod,
              )
            }
          >
            <option value="today">
              Today
            </option>

            <option value="week">
              Last 7 Days
            </option>

            <option value="month">
              Last 30 Days
            </option>
          </select>
        </div>

        <button
          type="button"
          className={styles.refresh}
          onClick={onRefresh}
          disabled={loading}
          aria-label="Refresh dashboard"
          title="Refresh dashboard"
        >
          <RefreshCw
            size={19}
            className={
              loading ? styles.spinning : ''
            }
          />
        </button>

        <Link
          to="/live-monitoring"
          className={styles.liveLink}
        >
          <Radio size={18} />
          Live Monitoring
        </Link>
      </div>
    </header>
  )
}