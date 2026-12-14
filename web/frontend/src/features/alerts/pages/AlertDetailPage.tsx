import { useEffect } from 'react'

import {
  Link,
  useParams,
} from 'react-router-dom'

import {
  ArrowLeft,
  Info,
  SearchX,
} from 'lucide-react'

import Card from '../../../components/common/Card'

import AlertDetailHeader
  from '../components/AlertDetailHeader/AlertDetailHeader'

import AlertEvidence
  from '../components/AlertEvidence/AlertEvidence'

import AlertAnalysis
  from '../components/AlertAnalysis/AlertAnalysis'

import ReviewActions
  from '../components/ReviewActions/ReviewActions'

import {
  useAlertStore,
} from '../stores/alertStore'

import styles from './AlertDetailPage.module.css'

export default function AlertDetailPage() {
  const { id } = useParams<{ id: string }>()

  const alert = useAlertStore(
    (state) =>
      state.alerts.find(
        (item) => item.id === id,
      ),
  )

  const markAsRead = useAlertStore(
    (state) => state.markAsRead,
  )

  const markAsReviewed = useAlertStore(
    (state) => state.markAsReviewed,
  )

  const dismissAlert = useAlertStore(
    (state) => state.dismissAlert,
  )

  const reopenAlert = useAlertStore(
    (state) => state.reopenAlert,
  )

  const alertId = alert?.id

  useEffect(() => {
    if (alertId) {
      markAsRead(alertId)
    }
  }, [alertId, markAsRead])

  if (!alert) {
    return (
      <div className={styles.page}>
        <Link
          to="/alerts"
          className={styles.backLink}
        >
          <ArrowLeft size={18} />
          Back to Alert Center
        </Link>

        <Card>
          <div className={styles.notFound}>
            <SearchX size={48} />

            <h1>Alert Not Found</h1>

            <p>
              The requested alert is not available
              in the current browser session.
            </p>

            <p>
              Demo alerts are stored in memory
              and may be lost after a page reload.
            </p>

            <Link
              to="/alerts"
              className={styles.primaryLink}
            >
              Return to Alert Center
            </Link>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <AlertDetailHeader alert={alert} />

      {alert.mode === 'demo' && (
        <div className={styles.notice}>
          <Info size={18} />

          <p>
            Demo evidence — Transcript, risk level,
            confidence and recommendations are
            generated from predefined scenarios.
          </p>
        </div>
      )}

      <AlertEvidence
        evidence={alert.evidence}
      />

      <section className={styles.reviewGrid}>
        <AlertAnalysis
          evidence={alert.evidence}
        />

        <ReviewActions
          key={alert.id}
          alert={alert}
          onReview={markAsReviewed}
          onDismiss={dismissAlert}
          onReopen={reopenAlert}
        />
      </section>

      <footer className={styles.footer}>
        <span>
          KidSense AI — Alert Evidence Workspace
        </span>

        <span>
          AI-assisted review
        </span>
      </footer>
    </div>
  )
}