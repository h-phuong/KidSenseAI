import {
  Brain,
  Lightbulb,
  Timer,
} from 'lucide-react'

import Card from '../../../../components/common/Card'
import Badge from '../../../../components/common/Badge'

import type {
  AIAnalysis as AIAnalysisData,
  RiskLevel,
} from '../../types/monitoring.types'

import {
  formatTime,
  formatLatency,
  formatConfidence,
  formatSegmentId,
} from '../../utils/formatters'

import styles from './AIAnalysis.module.css'

interface AIAnalysisProps {
  analysis: AIAnalysisData | null
}

const riskLabels: Record<RiskLevel, string> = {
  low: 'Low Risk',
  medium: 'Medium Risk',
  high: 'High Risk',
  unknown: 'Unknown',
}

export default function AIAnalysis({
  analysis,
}: AIAnalysisProps) {
  const confidence = analysis
    ? Math.max(0, Math.min(1, analysis.confidence))
    : 0

  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <Brain size={22} />

          <div>
            <h2>AI Analysis</h2>
            <p>Latest simulated AI result</p>
          </div>
        </div>

        {analysis && (
          <Badge variant={analysis.riskLevel}>
            {riskLabels[analysis.riskLevel]}
          </Badge>
        )}
      </header>

      {!analysis ? (
        <div className={styles.empty}>
          <Brain size={38} />
          <strong>Awaiting AI analysis</strong>
          <p>No segment has been analyzed.</p>
        </div>
      ) : (
        <>
          <div className={styles.category}>
            <span>
              {formatSegmentId(analysis.segmentId)}
            </span>

            <strong>{analysis.category}</strong>
          </div>

          <div className={styles.confidence}>
            <div className={styles.confidenceLabel}>
              <span>Simulated AI Confidence</span>

              <strong>
                {formatConfidence(confidence)}
              </strong>
            </div>

            <div
              className={styles.track}
              role="meter"
              aria-label="Simulated AI confidence"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(confidence * 100)}
            >
              <div
                className={styles.fill}
                style={{
                  width: `${confidence * 100}%`,
                }}
              />
            </div>
          </div>

          <div className={styles.reason}>
            <h3>Analysis Reason</h3>
            <p>{analysis.reason}</p>
          </div>

          <div className={styles.recommendation}>
            <h3>
              <Lightbulb size={18} />
              Recommendation
            </h3>

            <p>{analysis.recommendation}</p>
          </div>

          <footer className={styles.footer}>
            <span>
              <Timer size={15} />
              Demo latency:{' '}
              {formatLatency(analysis.latencyMs)}
            </span>

            <time dateTime={analysis.timestamp}>
              {formatTime(analysis.timestamp)}
            </time>
          </footer>
        </>
      )}
    </Card>
  )
}