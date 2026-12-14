import { Mic, Quote } from 'lucide-react'

import Card from '../../../../components/common/Card'

import FrameEvidence
  from '../../../live-monitoring/components/FrameEvidence/FrameEvidence'

import type {
  AlertEvidence as Evidence,
} from '../../types/alert.types'

import {
  formatTime,
  formatConfidence,
  formatSegmentId,
} from '../../../live-monitoring/utils/formatters'

import styles from '../AlertComponents.module.css'

interface AlertEvidenceProps {
  evidence: Evidence
}

export default function AlertEvidence({
  evidence,
}: AlertEvidenceProps) {
  const { transcript, frame } = evidence

  return (
    <section
      className={styles.evidenceGrid}
      aria-label="Archived alert evidence"
    >
      <FrameEvidence frame={frame} />

      <Card className={styles.transcriptCard}>
        <header className={styles.sectionHeader}>
          <div>
            <h2>Transcript Evidence</h2>

            <p>
              Archived speech-to-text result
            </p>
          </div>

          <Mic size={22} />
        </header>

        <div className={styles.transcriptQuote}>
          <Quote size={27} />

          <blockquote>
            {transcript.text}
          </blockquote>
        </div>

        <div className={styles.evidenceMetadata}>
          <div>
            <span>Segment</span>

            <strong>
              {formatSegmentId(transcript.segmentId)}
            </strong>
          </div>

          <div>
            <span>STT Confidence</span>

            <strong>
              {formatConfidence(transcript.confidence)}
            </strong>
          </div>

          <div>
            <span>Language</span>

            <strong>
              {transcript.language.toUpperCase()}
            </strong>
          </div>

          <div>
            <span>Timestamp</span>

            <strong>
              {formatTime(transcript.timestamp)}
            </strong>
          </div>
        </div>
      </Card>
    </section>
  )
}