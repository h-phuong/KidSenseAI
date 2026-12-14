import { Link } from 'react-router-dom'
import { Bell } from 'lucide-react'

import {
  useAlertStore,
} from '../../../features/alerts/stores/alertStore'

import styles from './Header.module.css'

export default function NotificationBell() {
  const unreadCount = useAlertStore(
    (state) =>
      state.alerts.filter(
        (alert) => alert.readStatus === 'unread',
      ).length,
  )

  const displayCount =
    unreadCount > 99 ? '99+' : unreadCount

  return (
    <Link
      to="/alerts"
      className={[
        styles.iconButton,
        styles.notificationButton,
      ].join(' ')}
      aria-label={`Open alert center. ${unreadCount} unread alerts`}
      title={`${unreadCount} unread alerts`}
    >
      <Bell size={21} />

      {unreadCount > 0 && (
        <span
          className={styles.notificationBadge}
          aria-hidden="true"
        >
          {displayCount}
        </span>
      )}
    </Link>
  )
}