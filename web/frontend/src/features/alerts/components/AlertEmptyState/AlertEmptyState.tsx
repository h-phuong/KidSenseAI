import { Link } from 'react-router-dom'

import {
  BellOff,
  SearchX,
  Radio,
} from 'lucide-react'

import styles from '../AlertComponents.module.css'

interface AlertEmptyStateProps {
  hasAlerts: boolean
  onReset: () => void
}

export default function AlertEmptyState({
  hasAlerts,
  onReset,
}: AlertEmptyStateProps) {
  const Icon = hasAlerts ? SearchX : BellOff

  return (
    <div className={styles.empty}>
      <div className={styles.emptyIcon}>
        <Icon size={36} />
      </div>

      <h3>
        {hasAlerts
          ? 'No matching alerts'
          : 'No monitoring alerts yet'}
      </h3>

      <p>
        {hasAlerts
          ? 'Try changing your search or filter conditions.'
          : 'Start a monitoring simulation to receive alerts.'}
      </p>

      {hasAlerts ? (
        <button
          type="button"
          className={styles.secondaryButton}
          onClick={onReset}
        >
          Reset filters
        </button>
      ) : (
        <Link
          to="/live-monitoring"
          className={styles.primaryButton}
        >
          <Radio size={18} />
          Open Live Monitoring
        </Link>
      )}
    </div>
  )
}