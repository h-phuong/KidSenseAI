import {
  Info,
  RefreshCw,
  AlertCircle,
} from 'lucide-react'

import Card from '../../../components/common/Card'
import Button from '../../../components/common/Button'
import Badge from '../../../components/common/Badge'

import DashboardHeader
  from '../components/DashboardHeader/DashboardHeader'

import MetricsOverview
  from '../components/MetricsOverview/MetricsOverview'

import RiskActivityChart
  from '../components/RiskActivityChart/RiskActivityChart'

import RiskDistributionChart
  from '../components/RiskDistributionChart/RiskDistributionChart'

import SystemPipeline
  from '../components/SystemPipeline/SystemPipeline'

import RecentAlerts
  from '../components/RecentAlerts/RecentAlerts'

import MonitoringSummary
  from '../components/MonitoringSummary/MonitoringSummary'

import { useDashboard }
  from '../hooks/useDashboard'

import styles from './DashboardPage.module.css'

export default function DashboardPage() {
  const {
    data,
    loading,
    error,
    period,
    changePeriod,
    refresh,
  } = useDashboard()

  const updatedTime = data
    ? new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Asia/Ho_Chi_Minh',
      }).format(new Date(data.updatedAt))
    : null

  return (
    <div className={styles.page}>
      <DashboardHeader
        period={period}
        loading={loading}
        onPeriodChange={changePeriod}
        onRefresh={refresh}
      />

      {data?.mode === 'demo' && (
        <div
          className={styles.demoNotice}
          role="status"
        >
          <div className={styles.noticeContent}>
            <Info size={18} />

            <Badge variant="info">
              Demo Mode
            </Badge>

            <span>
              Simulated monitoring data.
              AI Agent is not connected yet.
            </span>
          </div>

          {updatedTime && (
            <span className={styles.updatedAt}>
              Updated: {updatedTime}
            </span>
          )}
        </div>
      )}

      {loading && (
        <Card>
          <div
            className={styles.loading}
            role="status"
          >
            <RefreshCw
              size={30}
              className={styles.spinner}
            />

            <strong>Loading dashboard</strong>

            <p>
              Preparing monitoring data...
            </p>
          </div>
        </Card>
      )}

      {!loading && error && (
        <Card>
          <div
            className={styles.error}
            role="alert"
          >
            <AlertCircle size={36} />

            <h2>Unable to load dashboard</h2>

            <p>{error}</p>

            <Button onClick={refresh}>
              <RefreshCw size={16} />
              Try Again
            </Button>
          </div>
        </Card>
      )}

      {!loading && !error && data && (
        <>
          <MetricsOverview
            metrics={data.metrics}
          />

          <section
            className={styles.chartGrid}
            aria-label="Risk analytics"
          >
            <RiskActivityChart
              data={data.riskActivity}
            />

            <RiskDistributionChart
              data={data.riskDistribution}
            />
          </section>

          <SystemPipeline
            services={data.pipeline}
          />

          <section
            className={styles.bottomGrid}
            aria-label="Recent monitoring information"
          >
            <RecentAlerts
              alerts={data.recentAlerts}
            />

            <MonitoringSummary
              data={data.monitoring}
            />
          </section>

          <footer className={styles.footer}>
            <span>
              KidSense AI — Overview Dashboard
            </span>

            <span>
              {data.mode === 'demo'
                ? 'Simulated data for UI development'
                : 'Live monitoring workspace'}
            </span>
          </footer>
        </>
      )}
    </div>
  )
}