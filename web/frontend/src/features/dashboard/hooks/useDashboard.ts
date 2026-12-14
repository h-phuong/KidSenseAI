import {
  useMemo,
  useState,
  useEffect,
} from 'react'

import {
  useAlertStore,
} from '../../alerts/stores/alertStore'

import {
  useMonitoringStore,
} from '../../live-monitoring/stores/monitoringStore'

import {
  buildDashboardData,
} from '../utils/dashboardAnalytics'

import type {
  DashboardPeriod,
} from '../types/dashboard.types'

export function useDashboard() {
  const [period, setPeriod] =
    useState<DashboardPeriod>('today')

  const [currentTime, setCurrentTime] =
    useState(() => Date.now())

  const alerts = useAlertStore(
    (state) => state.alerts,
  )

  const session = useMonitoringStore(
    (state) => state.session,
  )

  const metrics = useMonitoringStore(
    (state) => state.metrics,
  )

  const connections = useMonitoringStore(
    (state) => state.connections,
  )

  useEffect(() => {
    const timer = window.setInterval(
      () => setCurrentTime(Date.now()),
      1000,
    )

    return () => {
      window.clearInterval(timer)
    }
  }, [])

  const data = useMemo(
    () =>
      buildDashboardData({
        alerts,
        session,
        metrics,
        connections,
        period,
        now: new Date(currentTime),
      }),
    [
      alerts,
      session,
      metrics,
      connections,
      period,
      currentTime,
    ],
  )

  function changePeriod(
    nextPeriod: DashboardPeriod,
  ) {
    setPeriod(nextPeriod)
    setCurrentTime(Date.now())
  }

  function refresh() {
    setCurrentTime(Date.now())
  }

  return {
    data,

    loading: false,
    error: null,

    period,
    changePeriod,
    refresh,
  }
}