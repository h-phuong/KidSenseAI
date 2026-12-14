import { useState } from 'react'

import {
  ClipboardCheck,
  CheckCircle,
  CircleX,
  RotateCcw,
} from 'lucide-react'

import Card from '../../../../components/common/Card'
import Badge from '../../../../components/common/Badge'

import type {
  AlertRecord,
} from '../../types/alert.types'

import {
  formatAlertDate,
} from '../../utils/alertUtils'

import styles from '../AlertComponents.module.css'

interface ReviewActionsProps {
  alert: AlertRecord

  onReview: (
    id: string,
    note?: string,
  ) => void

  onDismiss: (
    id: string,
    note?: string,
  ) => void

  onReopen: (id: string) => void
}

export default function ReviewActions({
  alert,
  onReview,
  onDismiss,
  onReopen,
}: ReviewActionsProps) {
  const [note, setNote] =
    useState(alert.reviewNote)

  const isPending =
    alert.reviewStatus === 'pending'

  const isReviewed =
    alert.reviewStatus === 'reviewed'

  const statusVariant = isPending
    ? 'medium'
    : isReviewed
      ? 'success'
      : 'unknown'

  function handleReopen() {
    setNote('')
    onReopen(alert.id)
  }

  return (
    <Card className={styles.reviewCard}>
      <header className={styles.sectionHeader}>
        <div className={styles.inline}>
          <ClipboardCheck size={22} />
          <h2>Review Decision</h2>
        </div>

        <Badge variant={statusVariant}>
          {isPending
            ? 'Pending'
            : isReviewed
              ? 'Reviewed'
              : 'Dismissed'}
        </Badge>
      </header>

      <p className={styles.muted}>
        Review the available evidence
        before making a decision.
      </p>

      {isPending ? (
        <>
          <label className={styles.field}>
            <span>Review Note (Optional)</span>

            <textarea
              value={note}
              maxLength={1000}
              rows={5}
              placeholder="Add a note about this alert..."
              onChange={(event) =>
                setNote(event.target.value)
              }
            />

            <small>
              {note.length}/1000 characters
            </small>
          </label>

          <div className={styles.reviewButtons}>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={() =>
                onReview(alert.id, note)
              }
            >
              <CheckCircle size={18} />
              Mark as Reviewed
            </button>

            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() =>
                onDismiss(alert.id, note)
              }
            >
              <CircleX size={18} />
              Dismiss Alert
            </button>
          </div>
        </>
      ) : (
        <>
          <div className={styles.reviewResult}>
            <div className={styles.inline}>
              {isReviewed
                ? <CheckCircle size={20} />
                : <CircleX size={20} />}

              <strong>
                {isReviewed
                  ? 'Alert reviewed'
                  : 'Alert dismissed'}
              </strong>
            </div>

            {alert.reviewedAt && (
              <small>
                {formatAlertDate(alert.reviewedAt)}
              </small>
            )}

            <p>
              {alert.reviewNote ||
                'No review note provided.'}
            </p>
          </div>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={handleReopen}
          >
            <RotateCcw size={18} />
            Reopen Alert
          </button>
        </>
      )}

      <small className={styles.muted}>
        Reviewing or dismissing an alert
        does not delete its evidence.
      </small>
    </Card>
  )
}