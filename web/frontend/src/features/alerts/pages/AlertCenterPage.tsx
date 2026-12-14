import { Info } from 'lucide-react'

import Card from '../../../components/common/Card'
import Badge from '../../../components/common/Badge'

import AlertHeader
  from '../components/AlertHeader/AlertHeader'

import AlertStatistics
  from '../components/AlertStatistics/AlertStatistics'

import AlertFilters
  from '../components/AlertFilters/AlertFilters'

import AlertTable
  from '../components/AlertTable/AlertTable'

import AlertPagination
  from '../components/AlertPagination/AlertPagination'

import AlertEmptyState
  from '../components/AlertEmptyState/AlertEmptyState'

import { useAlerts }
  from '../hooks/useAlerts'

import styles from './AlertCenterPage.module.css'

export default function AlertCenterPage() {
  const {
    alerts,

    statistics,
    categories,

    filters,
    updateFilters,
    resetFilters,

    paginatedAlerts,

    totalResults,
    totalPages,
    currentPage,
    pageSize,

    changePage,
    markAllAsRead,
  } = useAlerts()

  return (
    <div className={styles.page}>
      <AlertHeader
        unread={statistics.unread}
        onMarkAllAsRead={markAllAsRead}
      />

      <div className={styles.notice}>
        <Info size={19} />

        <Badge variant="info">
          Demo Mode
        </Badge>

        <span>
          Alerts are generated from monitoring
          simulation and stored in browser memory.
        </span>
      </div>

      <AlertStatistics
        statistics={statistics}
      />

      <AlertFilters
        filters={filters}
        categories={categories}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      <Card className={styles.alertList}>
        <header className={styles.listHeader}>
          <div>
            <h2>Monitoring Alerts</h2>

            <p>
              Review and manage captured alerts
            </p>
          </div>

          <div className={styles.listSummary}>
            <Badge variant="info">
              {statistics.unread} Unread
            </Badge>

            <Badge variant="unknown">
              {statistics.dismissed} Dismissed
            </Badge>
          </div>
        </header>

        {paginatedAlerts.length === 0 ? (
          <AlertEmptyState
            hasAlerts={alerts.length > 0}
            onReset={resetFilters}
          />
        ) : (
          <AlertTable
            alerts={paginatedAlerts}
          />
        )}

        <AlertPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          pageSize={pageSize}
          onPageChange={changePage}
        />
      </Card>

      <footer className={styles.footer}>
        <span>
          KidSense AI — Alert Review Center
        </span>

        <span>
          {statistics.total} archived alerts
        </span>
      </footer>
    </div>
  )
}