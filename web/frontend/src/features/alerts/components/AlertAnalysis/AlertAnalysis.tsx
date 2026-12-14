import AIAnalysis
  from '../../../live-monitoring/components/AIAnalysis/AIAnalysis'

import type {
  AlertEvidence,
} from '../../types/alert.types'

interface AlertAnalysisProps {
  evidence: AlertEvidence
}

export default function AlertAnalysis({
  evidence,
}: AlertAnalysisProps) {
  return (
    <AIAnalysis
      analysis={evidence.analysis}
    />
  )
}