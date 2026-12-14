import {
  useMemo,
  useState,
} from 'react'

import {
  useAlertStore,
} from '../stores/alertStore'

import {
  calculateAlertStatistics,
  defaultAlertFilters,
  filterAndSortAlerts,
  getAlertCategories,
} from '../utils/alertUtils'

import type {
  AlertFilters,
} from '../types/alert.types'

const PAGE_SIZE = 8

export function useAlerts() {
  const alerts = useAlertStore(
    (state) => state.alerts,
  )

  const markAsRead = useAlertStore(
    (state) => state.markAsRead,
  )

  const markAllAsRead = useAlertStore(
    (state) => state.markAllAsRead,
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

  const [filters, setFilters] =
    useState<AlertFilters>({
      ...defaultAlertFilters,
    })

  const [page, setPage] = useState(1)

  const statistics = useMemo(
    () => calculateAlertStatistics(alerts),
    [alerts],
  )

  const categories = useMemo(
    () => getAlertCategories(alerts),
    [alerts],
  )

  const filteredAlerts = useMemo(
    () => filterAndSortAlerts(
      alerts,
      filters,
    ),
    [alerts, filters],
  )

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredAlerts.length / PAGE_SIZE,
    ),
  )

  const currentPage = Math.min(
    Math.max(1, page),
    totalPages,
  )

  const paginatedAlerts = useMemo(() => {
    const start =
      (currentPage - 1) * PAGE_SIZE

    return filteredAlerts.slice(
      start,
      start + PAGE_SIZE,
    )
  }, [filteredAlerts, currentPage])

  function updateFilters(
    changes: Partial<AlertFilters>,
  ) {
    setFilters((previous) => ({
      ...previous,
      ...changes,
    }))

    setPage(1)
  }

  function resetFilters() {
    setFilters({
      ...defaultAlertFilters,
    })

    setPage(1)
  }

  function changePage(nextPage: number) {
    setPage(
      Math.min(
        Math.max(1, nextPage),
        totalPages,
      ),
    )
  }

  return {
    alerts,

    statistics,
    categories,

    filters,
    updateFilters,
    resetFilters,

    filteredAlerts,
    paginatedAlerts,

    totalResults: filteredAlerts.length,
    totalPages,
    currentPage,
    pageSize: PAGE_SIZE,

    changePage,

    markAsRead,
    markAllAsRead,
    markAsReviewed,
    dismissAlert,
    reopenAlert,
  }
}