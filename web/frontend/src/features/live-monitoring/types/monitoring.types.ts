export type MonitoringMode =
  | 'demo'
  | 'live'

export type SessionStatus =
  | 'idle'
  | 'running'
  | 'paused'
  | 'stopped'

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

export type EventSeverity =
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'

export type EventSource =
  | 'monitoring'
  | 'stt'
  | 'ai-agent'
  | 'backend'
  | 'website'
  | 'system'

export interface MonitoringSession {
  id: string
  deviceName: string
  mode: MonitoringMode
  status: SessionStatus
  startedAt: string | null
  endedAt: string | null
}

export interface TranscriptSegment {
  id: string
  segmentId: string
  text: string
  timestamp: string
  confidence: number
  language: string
}

export interface FrameEvidence {
  id: string
  segmentId: string
  imageUrl: string | null
  timestamp: string
  width: number
  height: number
  description: string
}

export interface AIAnalysis {
  id: string
  segmentId: string
  riskLevel: RiskLevel
  confidence: number
  category: string
  reason: string
  recommendation: string
  timestamp: string
  latencyMs: number
}

export interface MonitoringAlert {
  id: string
  segmentId: string
  title: string
  riskLevel: RiskLevel
  category: string
  timestamp: string
  reviewed: boolean
}

export interface MonitoringEvent {
  id: string
  source: EventSource
  severity: EventSeverity
  message: string
  timestamp: string
  segmentId?: string
}

export interface MonitoringMetrics {
  processedSegments: number
  totalAlerts: number
  highRiskAlerts: number
  processingLatencyMs: number
  averageLatencyMs: number
  elapsedSeconds: number
}

export interface ServiceConnection {
  id: string
  name: string
  status: ConnectionStatus
}

export interface SimulationPacket {
  transcript: TranscriptSegment
  frame: FrameEvidence
  analysis: AIAnalysis
  alert: MonitoringAlert | null
  events: MonitoringEvent[]
}