import { useEffect, useState } from 'react'

import { getDashboardData } from '../api/dashboardApi'

import type {
  DashboardData,
  DashboardPeriod,
} from '../types/dashboard.types'

interface DashboardState {
  data: DashboardData | null
  loading: boolean
  error: string | null
}

export function useDashboard() {
  const [period, setPeriod] =
    useState<DashboardPeriod>('today')

  const [refreshKey, setRefreshKey] =
    useState(0)

  const [state, setState] =
    useState<DashboardState>({
      data: null,
      loading: true,
      error: null,
    })

  useEffect(() => {
    let cancelled = false

    async function loadDashboard() {
      try {
        const data =
          await getDashboardData(period)

        if (!cancelled) {
          setState({
            data,
            loading: false,
            error: null,
          })
        }
      } catch {
        if (!cancelled) {
          setState({
            data: null,
            loading: false,
            error: 'Unable to load dashboard data.',
          })
        }
      }
    }

    void loadDashboard()

    return () => {
      cancelled = true
    }
  }, [period, refreshKey])

  function changePeriod(
    nextPeriod: DashboardPeriod,
  ) {
    if (nextPeriod === period) return

    setState((previous) => ({
      ...previous,
      loading: true,
      error: null,
    }))

    setPeriod(nextPeriod)
  }

  function refresh() {
    setState((previous) => ({
      ...previous,
      loading: true,
      error: null,
    }))

    setRefreshKey((previous) => previous + 1)
  }

  return {
    ...state,
    period,
    changePeriod,
    refresh,
  }
}