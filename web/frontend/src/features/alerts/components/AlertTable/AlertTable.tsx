import { Link } from 'react-router-dom'

import {
  ShieldAlert,
  ChevronRight,
} from 'lucide-react'

import Badge from '../../../../components/common/Badge'

import type {
  AlertRecord,
  ReviewStatus,
} from '../../types/alert.types'

import {
  riskLabels,
  formatAlertDate,
  formatShortAlertId,
} from '../../utils/alertUtils'

import styles from '../AlertComponents.module.css'

interface AlertTableProps {
  alerts: AlertRecord[]
}

const reviewConfig: Record<
  ReviewStatus,
  {
    label: string
    variant: 'medium' | 'success' | 'unknown'
  }
> = {
  pending: {
    label: 'Pending',
    variant: 'medium',
  },
  reviewed: {
    label: 'Reviewed',
    variant: 'success',
  },
  dismissed: {
    label: 'Dismissed',
    variant: 'unknown',
  },
}

export default function AlertTable({
  alerts,
}: AlertTableProps) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Alert / Category</th>
            <th scope="col">Risk Level</th>
            <th scope="col">Detected At</th>
            <th scope="col">Read Status</th>
            <th scope="col">Review Status</th>
            <th scope="col">Action</th>
          </tr>
        </thead>

        <tbody>
          {alerts.map((alert) => {
            const review =
              reviewConfig[alert.reviewStatus]

            return (
              <tr key={alert.id}>
                <td>
                  <div className={styles.alertIdentity}>
                    <div
                      className={[
                        styles.alertIcon,
                        styles[alert.riskLevel],
                      ].join(' ')}
                    >
                      <ShieldAlert size={21} />
                    </div>

                    <div className={styles.alertInfo}>
                      <Link
                        to={`/alerts/${encodeURIComponent(alert.id)}`}
                        className={styles.alertTitle}
                      >
                        {alert.title}

                        {alert.readStatus === 'unread' && (
                          <span
                            className={styles.unreadDot}
                            aria-label="Unread"
                          />
                        )}
                      </Link>

                      <span>{alert.category}</span>

                      <small>
                        {formatShortAlertId(alert.id)}
                        {' · '}
                        {alert.deviceName}
                      </small>
                    </div>
                  </div>
                </td>

                <td>
                  <Badge variant={alert.riskLevel}>
                    {riskLabels[alert.riskLevel]}
                  </Badge>
                </td>

                <td>
                  <time dateTime={alert.timestamp}>
                    {formatAlertDate(alert.timestamp)}
                  </time>
                </td>

                <td>
                  <Badge
                    variant={
                      alert.readStatus === 'unread'
                        ? 'info'
                        : 'unknown'
                    }
                  >
                    {alert.readStatus === 'unread'
                      ? 'Unread'
                      : 'Read'}
                  </Badge>
                </td>

                <td>
                  <Badge variant={review.variant}>
                    {review.label}
                  </Badge>
                </td>

                <td>
                  <Link
                    to={`/alerts/${encodeURIComponent(alert.id)}`}
                    className={styles.viewButton}
                  >
                    View
                    <ChevronRight size={16} />
                  </Link>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}