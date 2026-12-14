export type RiskLevel =
  | 'low'
  | 'medium'
  | 'high'
  | 'unknown'

export type ConnectionStatus =
  | 'online'
  | 'offline'
  | 'connecting'
  | 'unknown'

export type DashboardPeriod =
  | 'today'
  | 'week'
  | 'month'

export interface DashboardMetrics {
  totalAlerts: number
  highRiskAlerts: number
  unreadAlerts: number
  monitoringMinutes: number
  connectedDevices: number
}

export interface RiskActivityPoint {
  time: string
  low: number
  medium: number
  high: number
}

export interface RiskDistributionItem {
  level: RiskLevel
  label: string
  value: number
}

export interface PipelineService {
  id: string
  name: string
  description: string
  status: ConnectionStatus
}

export interface DashboardAlert {
  id: string
  title: string
  description: string
  riskLevel: RiskLevel
  category: string
  timestamp: string
  reviewed: boolean
}

export interface MonitoringSummary {
  sessionId: string
  deviceName: string
  status: 'active' | 'idle' | 'stopped'
  durationMinutes: number
  processedSegments: number
}

export interface DashboardData {
  mode: 'demo' | 'live'
  period: DashboardPeriod
  updatedAt: string
  metrics: DashboardMetrics
  riskActivity: RiskActivityPoint[]
  riskDistribution: RiskDistributionItem[]
  pipeline: PipelineService[]
  recentAlerts: DashboardAlert[]
  monitoring: MonitoringSummary
}