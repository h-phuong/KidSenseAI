import { useState } from 'react'
import { Camera, ImageOff } from 'lucide-react'

import Card from '../../../../components/common/Card'
import Badge from '../../../../components/common/Badge'

import type {
  FrameEvidence as FrameEvidenceData,
} from '../../types/monitoring.types'

import {
  formatTime,
  formatSegmentId,
} from '../../utils/formatters'

import styles from './FrameEvidence.module.css'

interface FrameEvidenceProps {
  frame: FrameEvidenceData | null
}

export default function FrameEvidence({
  frame,
}: FrameEvidenceProps) {
  const [failedUrl, setFailedUrl] =
    useState<string | null>(null)

  const hasImage =
    Boolean(frame?.imageUrl) &&
    frame?.imageUrl !== failedUrl

  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <div>
          <h2>Frame Evidence</h2>
          <p>Latest captured visual evidence</p>
        </div>

        <Badge variant="info">
          Latest Frame
        </Badge>
      </header>

      <div className={styles.preview}>
        {hasImage && frame?.imageUrl ? (
          <img
            src={frame.imageUrl}
            alt={frame.description}
            className={styles.image}
            onError={() => setFailedUrl(frame.imageUrl)}
          />
        ) : (
          <div className={styles.placeholder}>
            {frame?.imageUrl ? (
              <ImageOff size={42} />
            ) : (
              <Camera size={42} />
            )}

            <strong>
              {frame
                ? frame.imageUrl
                  ? 'Unable to load image'
                  : 'Simulated Frame'
                : 'Awaiting Frame'}
            </strong>

            <span>
              No actual image available
            </span>
          </div>
        )}
      </div>

      {frame && (
        <>
          <div className={styles.metadata}>
            <div>
              <span>Segment</span>
              <strong>
                {formatSegmentId(frame.segmentId)}
              </strong>
            </div>

            <div>
              <span>
                {frame.imageUrl
                  ? 'Resolution'
                  : 'Resolution (Demo)'}
              </span>
              <strong>
                {frame.width} × {frame.height}
              </strong>
            </div>

            <div>
              <span>Timestamp</span>
              <strong>
                {formatTime(frame.timestamp)}
              </strong>
            </div>
          </div>

          <p className={styles.description}>
            {frame.description}
          </p>
        </>
      )}
    </Card>
  )
}