import { Link } from 'react-router-dom'
import { Radio, MailCheck } from 'lucide-react'

import styles from '../AlertComponents.module.css'

interface AlertHeaderProps {
  unread: number
  onMarkAllAsRead: () => void
}

export default function AlertHeader({
  unread,
  onMarkAllAsRead,
}: AlertHeaderProps) {
  return (
    <header className={styles.pageHeader}>
      <div className={styles.heading}>
        <span className={styles.eyebrow}>
          KIDSENSE AI / ALERT WORKSPACE
        </span>

        <h1>Alert Review Center</h1>

        <p>
          Review flagged content, evidence
          and AI recommendations.
        </p>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.secondaryButton}
          onClick={onMarkAllAsRead}
          disabled={unread === 0}
        >
          <MailCheck size={18} />
          Mark all as read
        </button>

        <Link
          to="/live-monitoring"
          className={styles.primaryButton}
        >
          <Radio size={18} />
          Live Monitoring
        </Link>
      </div>
    </header>
  )
}