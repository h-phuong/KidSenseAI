import { Link } from 'react-router-dom'

import {
  ArrowLeft,
  ShieldAlert,
} from 'lucide-react'

import Card from '../../../../components/common/Card'
import Badge from '../../../../components/common/Badge'

import type {
  AlertRecord,
} from '../../types/alert.types'

import {
  riskLabels,
  formatAlertDate,
  formatShortAlertId,
} from '../../utils/alertUtils'

import {
  formatSegmentId,
} from '../../../live-monitoring/utils/formatters'

import styles from '../AlertComponents.module.css'

interface AlertDetailHeaderProps {
  alert: AlertRecord
}

export default function AlertDetailHeader({
  alert,
}: AlertDetailHeaderProps) {
  const reviewVariant =
    alert.reviewStatus === 'reviewed'
      ? 'success'
      : alert.reviewStatus === 'pending'
        ? 'medium'
        : 'unknown'

  const metadata = [
    {
      label: 'Category',
      value: alert.category,
    },
    {
      label: 'Device',
      value: alert.deviceName,
    },
    {
      label: 'Detected At',
      value: formatAlertDate(alert.timestamp),
    },
    {
      label: 'Source',
      value: alert.mode === 'demo'
        ? 'Simulation Engine'
        : 'AI Agent',
    },
    {
      label: 'Segment ID',
      value: formatSegmentId(alert.segmentId),
    },
    {
      label: 'Session ID',
      value: alert.sessionId,
    },
  ]

  return (
    <div className={styles.detailHeader}>
      <Link
        to="/alerts"
        className={styles.backLink}
      >
        <ArrowLeft size={18} />
        Back to Alert Center
      </Link>

      <Card className={styles.detailCard}>
        <div className={styles.detailTitleRow}>
          <div
            className={[
              styles.largeAlertIcon,
              styles[alert.riskLevel],
            ].join(' ')}
          >
            <ShieldAlert size={32} />
          </div>

          <div className={styles.detailTitle}>
            <span className={styles.eyebrow}>
              {formatShortAlertId(alert.id)}
            </span>

            <h1>{alert.title}</h1>

            <p>{alert.deviceName}</p>
          </div>
        </div>

        <div className={styles.actions}>
          <Badge variant={alert.riskLevel}>
            {riskLabels[alert.riskLevel]}
          </Badge>

          <Badge variant={reviewVariant}>
            {alert.reviewStatus === 'pending'
              ? 'Pending Review'
              : alert.reviewStatus === 'reviewed'
                ? 'Reviewed'
                : 'Dismissed'}
          </Badge>

          <Badge variant="unknown">
            {alert.readStatus === 'read'
              ? 'Read'
              : 'Unread'}
          </Badge>
        </div>

        <div className={styles.detailMetadata}>
          {metadata.map((item) => (
            <div key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}