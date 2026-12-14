import type {
  RiskLevel,
  TranscriptSegment,
  FrameEvidence,
  AIAnalysis,
  MonitoringMode,
} from '../../live-monitoring/types/monitoring.types'

export type { RiskLevel }

export type ReadStatus =
  | 'unread'
  | 'read'

export type ReviewStatus =
  | 'pending'
  | 'reviewed'
  | 'dismissed'

export type AlertSort =
  | 'newest'
  | 'oldest'
  | 'risk-high'
  | 'risk-low'

export interface AlertEvidence {
  transcript: TranscriptSegment
  frame: FrameEvidence
  analysis: AIAnalysis
}

export interface AlertRecord {
  id: string
  sessionId: string
  segmentId: string

  deviceName: string
  mode: MonitoringMode

  title: string
  category: string
  riskLevel: RiskLevel

  timestamp: string

  readStatus: ReadStatus
  reviewStatus: ReviewStatus

  readAt: string | null
  reviewedAt: string | null

  reviewNote: string

  evidence: AlertEvidence
}

export interface AlertFilters {
  search: string

  riskLevel: RiskLevel | 'all'
  category: string

  readStatus: ReadStatus | 'all'
  reviewStatus: ReviewStatus | 'all'

  sort: AlertSort
}

export interface AlertStatistics {
  total: number
  highRisk: number
  mediumRisk: number
  lowRisk: number
  unknownRisk: number

  unread: number
  pending: number
  reviewed: number
  dismissed: number
}