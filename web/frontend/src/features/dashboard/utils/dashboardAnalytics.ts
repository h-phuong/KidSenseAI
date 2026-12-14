import type {
  AlertRecord,
} from '../../alerts/types/alert.types'

import type {
  MonitoringSession,
  MonitoringMetrics,
  ServiceConnection,
} from '../../live-monitoring/types/monitoring.types'

import type {
  DashboardData,
  DashboardPeriod,
  RiskActivityPoint,
  RiskDistributionItem,
  PipelineService,
  RiskLevel,
} from '../types/dashboard.types'

const TIME_ZONE = 'Asia/Ho_Chi_Minh'

const riskLabels: Record<RiskLevel, string> = {
  low: 'Low Risk',
  medium: 'Medium Risk',
  high: 'High Risk',
  unknown: 'Unknown',
}

const pipelineDescriptions: Record<string, string> = {
  monitoring: 'Audio and frame capture',
  stt: 'Speech-to-text processing',
  'ai-agent': 'Multimodal AI analysis',
  backend: 'Alert processing and storage',
  website: 'Realtime interface',
}

const dayFormatter = new Intl.DateTimeFormat(
  'en-CA',
  {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  },
)

const hourFormatter = new Intl.DateTimeFormat(
  'en-GB',
  {
    timeZone: TIME_ZONE,
    hour: '2-digit',
    hourCycle: 'h23',
  },
)

function getDateKey(date: Date): string {
  const parts = dayFormatter.formatToParts(date)

  const year = parts.find(
    (part) => part.type === 'year',
  )?.value

  const month = parts.find(
    (part) => part.type === 'month',
  )?.value

  const day = parts.find(
    (part) => part.type === 'day',
  )?.value

  return `${year}-${month}-${day}`
}

function getPeriodDays(
  period: DashboardPeriod,
): number {
  switch (period) {
    case 'week':
      return 7

    case 'month':
      return 30

    default:
      return 1
  }
}

function getPeriodDateKeys(
  period: DashboardPeriod,
  now: Date,
): string[] {
  const days = getPeriodDays(period)

  return Array.from(
    { length: days },
    (_, index) => {
      const offset = days - 1 - index

      const date = new Date(
        now.getTime() - offset * 86400000,
      )

      return getDateKey(date)
    },
  )
}

export function filterAlertsByPeriod(
  alerts: AlertRecord[],
  period: DashboardPeriod,
  now: Date,
): AlertRecord[] {
  const dateKeys = new Set(
    getPeriodDateKeys(period, now),
  )

  return alerts.filter((alert) => {
    const date = new Date(alert.timestamp)

    if (Number.isNaN(date.getTime())) {
      return false
    }

    if (date.getTime() > now.getTime()) {
      return false
    }

    return dateKeys.has(getDateKey(date))
  })
}

export function buildRiskActivity(
  alerts: AlertRecord[],
  period: DashboardPeriod,
  now: Date,
): RiskActivityPoint[] {
  const buckets = new Map<
    string,
    RiskActivityPoint
  >()

  if (period === 'today') {
    for (let hour = 0; hour < 24; hour += 1) {
      const key =
        String(hour).padStart(2, '0')

      buckets.set(key, {
        time: `${key}:00`,
        low: 0,
        medium: 0,
        high: 0,
      })
    }
  } else {
    const dateKeys =
      getPeriodDateKeys(period, now)

    for (const key of dateKeys) {
      const [, month, day] = key.split('-')

      buckets.set(key, {
        time: `${day}/${month}`,
        low: 0,
        medium: 0,
        high: 0,
      })
    }
  }

  for (const alert of alerts) {
    const date = new Date(alert.timestamp)

    if (Number.isNaN(date.getTime())) {
      continue
    }

    const key = period === 'today'
      ? hourFormatter.format(date)
      : getDateKey(date)

    const bucket = buckets.get(key)

    if (!bucket) continue

    if (
      alert.riskLevel === 'low' ||
      alert.riskLevel === 'medium' ||
      alert.riskLevel === 'high'
    ) {
      bucket[alert.riskLevel] += 1
    }
  }

  return Array.from(buckets.values())
}

export function buildRiskDistribution(
  alerts: AlertRecord[],
): RiskDistributionItem[] {
  const levels: RiskLevel[] = [
    'low',
    'medium',
    'high',
    'unknown',
  ]

  return levels.map((level) => ({
    level,
    label: riskLabels[level],

    value: alerts.filter(
      (alert) => alert.riskLevel === level,
    ).length,
  }))
}

interface BuildDashboardInput {
  alerts: AlertRecord[]
  session: MonitoringSession
  metrics: MonitoringMetrics
  connections: ServiceConnection[]
  period: DashboardPeriod
  now: Date
}

export function buildDashboardData({
  alerts,
  session,
  metrics,
  connections,
  period,
  now,
}: BuildDashboardInput): DashboardData {
  const filteredAlerts = filterAlertsByPeriod(
    alerts,
    period,
    now,
  )

  const isActive =
    session.status === 'running' ||
    session.status === 'paused'

  const pipeline: PipelineService[] =
    connections.map((connection) => ({
      id: connection.id,
      name: connection.name,

      description:
        `Simulated — ${
          pipelineDescriptions[connection.id] ||
          'System service'
        }`,

      status: connection.status,
    }))

  const recentAlerts = [...filteredAlerts]
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() -
        new Date(a.timestamp).getTime(),
    )
    .slice(0, 5)
    .map((alert) => ({
      id: alert.id,
      title: alert.title,

      description:
        alert.evidence.analysis.reason,

      category: alert.category,
      riskLevel: alert.riskLevel,
      timestamp: alert.timestamp,

      // Existing RecentAlerts uses this field
      // to control its unread indicator.
      reviewed: alert.readStatus === 'read',
    }))

  return {
    mode: session.mode,
    period,

    updatedAt: now.toISOString(),

    metrics: {
      totalAlerts: filteredAlerts.length,

      highRiskAlerts: filteredAlerts.filter(
        (alert) => alert.riskLevel === 'high',
      ).length,

      unreadAlerts: filteredAlerts.filter(
        (alert) => alert.readStatus === 'unread',
      ).length,

      monitoringMinutes: Math.floor(
        metrics.elapsedSeconds / 60,
      ),

      connectedDevices:
        isActive &&
        connections.some(
          (connection) =>
            connection.id === 'monitoring' &&
            connection.status === 'online',
        )
          ? 1
          : 0,
    },

    riskActivity: buildRiskActivity(
      filteredAlerts,
      period,
      now,
    ),

    riskDistribution:
      buildRiskDistribution(filteredAlerts),

    pipeline,

    recentAlerts,

    monitoring: {
      sessionId:
        session.id || 'No active session',

      deviceName: session.deviceName,

      status:
        session.status === 'running'
          ? 'active'
          : session.status === 'stopped'
            ? 'stopped'
            : 'idle',

      durationMinutes: Math.floor(
        metrics.elapsedSeconds / 60,
      ),

      processedSegments:
        metrics.processedSegments,
    },
  }
}