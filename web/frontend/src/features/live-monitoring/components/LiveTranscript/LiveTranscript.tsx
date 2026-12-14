import { Mic, MessageSquare } from 'lucide-react'

import Card from '../../../../components/common/Card'

import type {
  TranscriptSegment,
} from '../../types/monitoring.types'

import {
  formatTime,
  formatConfidence,
  formatSegmentId,
} from '../../utils/formatters'

import styles from './LiveTranscript.module.css'

interface LiveTranscriptProps {
  transcripts: TranscriptSegment[]
}

export default function LiveTranscript({
  transcripts,
}: LiveTranscriptProps) {
  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <div>
          <h2>Live Transcript</h2>

          <p>
            Speech-to-text output
          </p>
        </div>

        <span className={styles.count}>
          <Mic size={16} />
          {transcripts.length} retained
        </span>
      </header>

      {transcripts.length === 0 ? (
        <div className={styles.empty}>
          <MessageSquare size={36} />

          <strong>No transcript available</strong>

          <p>
            Start the simulation to receive
            transcript segments.
          </p>
        </div>
      ) : (
        <div className={styles.list}>
          {transcripts.map((segment, index) => (
            <article
              key={segment.id}
              className={[
                styles.segment,
                index === 0 ? styles.latest : '',
              ].join(' ')}
            >
              <div className={styles.segmentHeader}>
                <strong>
                  {formatSegmentId(segment.segmentId)}
                </strong>

                {index === 0 && (
                  <span className={styles.latestLabel}>
                    Latest
                  </span>
                )}

                <time dateTime={segment.timestamp}>
                  {formatTime(segment.timestamp)}
                </time>
              </div>

              <p>{segment.text}</p>

              <div className={styles.metadata}>
                <span>
                  STT Confidence:{' '}
                  {formatConfidence(segment.confidence)}
                </span>

                <span>
                  Language: {segment.language.toUpperCase()}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </Card>
  )
}