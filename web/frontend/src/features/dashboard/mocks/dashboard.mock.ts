import type {
  DashboardData,
  DashboardPeriod,
  RiskActivityPoint,
} from '../types/dashboard.types'

const activity: RiskActivityPoint[] = [
  { time: '09:00', low: 1, medium: 0, high: 0 },
  { time: '10:00', low: 2, medium: 1, high: 1 },
  { time: '11:00', low: 1, medium: 2, high: 0 },
  { time: '12:00', low: 3, medium: 2, high: 2 },
  { time: '13:00', low: 2, medium: 1, high: 1 },
  { time: '14:00', low: 1, medium: 2, high: 2 },
]

export function createMockDashboard(
  period: DashboardPeriod,
): DashboardData {
  const multiplier = {
    today: 1,
    week: 5,
    month: 18,
  }[period]

  const riskActivity = activity.map((point) => ({
    ...point,
    low: point.low * multiplier,
    medium: point.medium * multiplier,
    high: point.high * multiplier,
  }))

  const totals = riskActivity.reduce(
    (result, point) => ({
      low: result.low + point.low,
      medium: result.medium + point.medium,
      high: result.high + point.high,
    }),
    { low: 0, medium: 0, high: 0 },
  )

  return {
    mode: 'demo',
    period,
    updatedAt: new Date().toISOString(),

    metrics: {
      totalAlerts:
        totals.low + totals.medium + totals.high,

      highRiskAlerts: totals.high,
      unreadAlerts: 5 * multiplier,
      monitoringMinutes: 210 * multiplier,
      connectedDevices: 1,
    },

    riskActivity,

    riskDistribution: [
      {
        level: 'low',
        label: 'Low Risk',
        value: totals.low,
      },
      {
        level: 'medium',
        label: 'Medium Risk',
        value: totals.medium,
      },
      {
        level: 'high',
        label: 'High Risk',
        value: totals.high,
      },
    ],

    pipeline: [
      {
        id: 'monitoring',
        name: 'Monitoring',
        description: 'Audio and frame capture',
        status: 'online',
      },
      {
        id: 'stt',
        name: 'STT Engine',
        description: 'Speech-to-text processing',
        status: 'online',
      },
      {
        id: 'ai-agent',
        name: 'AI Agent',
        description: 'Multimodal risk analysis',
        status: 'online',
      },
      {
        id: 'backend',
        name: 'Backend API',
        description: 'Alert processing and storage',
        status: 'online',
      },
      {
        id: 'website',
        name: 'Website',
        description: 'Realtime alert presentation',
        status: 'online',
      },
    ],

    recentAlerts: [
      {
        id: 'DEMO-001',
        title: 'Inappropriate language detected',
        description:
          'Simulated transcript contains offensive language.',
        riskLevel: 'high',
        category: 'Language',
        timestamp: '2026-12-14T14:00:00+07:00',
        reviewed: false,
      },
      {
        id: 'DEMO-002',
        title: 'Potentially inappropriate behavior',
        description:
          'Simulated visual content requires review.',
        riskLevel: 'medium',
        category: 'Behavior',
        timestamp: '2026-12-14T13:45:00+07:00',
        reviewed: false,
      },
      {
        id: 'DEMO-003',
        title: 'Language requires attention',
        description:
          'Simulated context requires further evaluation.',
        riskLevel: 'medium',
        category: 'Language',
        timestamp: '2026-12-14T13:20:00+07:00',
        reviewed: true,
      },
      {
        id: 'DEMO-004',
        title: 'Low-risk content flagged',
        description:
          'Simulated content contains a minor concern.',
        riskLevel: 'low',
        category: 'Content',
        timestamp: '2026-12-14T12:55:00+07:00',
        reviewed: true,
      },
    ],

    monitoring: {
      sessionId: 'DEMO-SESSION-001',
      deviceName: 'Living Room TV',
      status: 'active',
      durationMinutes: 210,
      processedSegments: 126,
    },
  }
}