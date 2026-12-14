import type {
  AlertRecord,
  AlertFilters,
  AlertStatistics,
  RiskLevel,
} from '../types/alert.types'

export const defaultAlertFilters: AlertFilters = {
  search: '',

  riskLevel: 'all',
  category: 'all',

  readStatus: 'all',
  reviewStatus: 'all',

  sort: 'newest',
}

export const riskLabels: Record<RiskLevel, string> = {
  low: 'Low Risk',
  medium: 'Medium Risk',
  high: 'High Risk',
  unknown: 'Unknown',
}

const riskPriority: Record<RiskLevel, number> = {
  low: 1,
  medium: 2,
  high: 3,
  unknown: 0,
}

export function calculateAlertStatistics(
  alerts: AlertRecord[],
): AlertStatistics {
  return {
    total: alerts.length,

    highRisk: alerts.filter(
      (alert) => alert.riskLevel === 'high',
    ).length,

    mediumRisk: alerts.filter(
      (alert) => alert.riskLevel === 'medium',
    ).length,

    lowRisk: alerts.filter(
      (alert) => alert.riskLevel === 'low',
    ).length,

    unknownRisk: alerts.filter(
      (alert) => alert.riskLevel === 'unknown',
    ).length,

    unread: alerts.filter(
      (alert) => alert.readStatus === 'unread',
    ).length,

    pending: alerts.filter(
      (alert) => alert.reviewStatus === 'pending',
    ).length,

    reviewed: alerts.filter(
      (alert) => alert.reviewStatus === 'reviewed',
    ).length,

    dismissed: alerts.filter(
      (alert) => alert.reviewStatus === 'dismissed',
    ).length,
  }
}

export function filterAndSortAlerts(
  alerts: AlertRecord[],
  filters: AlertFilters,
): AlertRecord[] {
  const keyword =
    filters.search.trim().toLowerCase()

  const results = alerts.filter((alert) => {
    const searchableText = [
      alert.id,
      alert.title,
      alert.category,
      alert.deviceName,
      alert.segmentId,
      alert.evidence.transcript.text,
      alert.evidence.analysis.reason,
    ]
      .join(' ')
      .toLowerCase()

    const matchesSearch =
      !keyword ||
      searchableText.includes(keyword)

    const matchesRisk =
      filters.riskLevel === 'all' ||
      alert.riskLevel === filters.riskLevel

    const matchesCategory =
      filters.category === 'all' ||
      alert.category === filters.category

    const matchesReadStatus =
      filters.readStatus === 'all' ||
      alert.readStatus === filters.readStatus

    const matchesReviewStatus =
      filters.reviewStatus === 'all' ||
      alert.reviewStatus === filters.reviewStatus

    return (
      matchesSearch &&
      matchesRisk &&
      matchesCategory &&
      matchesReadStatus &&
      matchesReviewStatus
    )
  })

  return results.sort((a, b) => {
    const newestFirst =
      new Date(b.timestamp).getTime() -
      new Date(a.timestamp).getTime()

    switch (filters.sort) {
      case 'oldest':
        return -newestFirst

      case 'risk-high':
        return (
          riskPriority[b.riskLevel] -
          riskPriority[a.riskLevel]
        ) || newestFirst

      case 'risk-low':
        return (
          riskPriority[a.riskLevel] -
          riskPriority[b.riskLevel]
        ) || newestFirst

      case 'newest':
      default:
        return newestFirst
    }
  })
}

export function getAlertCategories(
  alerts: AlertRecord[],
): string[] {
  return Array.from(
    new Set(
      alerts.map((alert) => alert.category),
    ),
  ).sort()
}

export function formatAlertDate(
  timestamp: string,
): string {
  const date = new Date(timestamp)

  if (Number.isNaN(date.getTime())) {
    return 'Unknown time'
  }

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',

    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',

    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(date)
}

export function formatShortAlertId(
  id: string,
): string {
  const match = id.match(/SEG-(\d+)-ALERT$/)

  return match
    ? `ALERT-${match[1]}`
    : id
}