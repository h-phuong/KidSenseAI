import {
  Play,
  Pause,
  Square,
  RotateCcw,
  Tv,
} from 'lucide-react'

import Card from '../../../../components/common/Card'
import Button from '../../../../components/common/Button'
import Badge from '../../../../components/common/Badge'

import type {
  MonitoringSession,
} from '../../types/monitoring.types'

import styles from './SessionControls.module.css'

interface SessionControlsProps {
  session: MonitoringSession

  canStart: boolean
  canPause: boolean
  canResume: boolean
  canStop: boolean
  canReset: boolean

  onStart: () => void
  onPause: () => void
  onResume: () => void
  onStop: () => void
  onReset: () => void
}

const statusConfig = {
  idle: {
    label: 'Ready',
    variant: 'unknown',
  },
  running: {
    label: 'Running',
    variant: 'success',
  },
  paused: {
    label: 'Paused',
    variant: 'medium',
  },
  stopped: {
    label: 'Stopped',
    variant: 'unknown',
  },
} as const

export default function SessionControls({
  session,
  canStart,
  canPause,
  canResume,
  canStop,
  canReset,
  onStart,
  onPause,
  onResume,
  onStop,
  onReset,
}: SessionControlsProps) {
  const status = statusConfig[session.status]

  return (
    <Card className={styles.card}>
      <div className={styles.device}>
        <div className={styles.deviceIcon}>
          <Tv size={26} />
        </div>

        <div className={styles.deviceInfo}>
          <div className={styles.title}>
            <strong>{session.deviceName}</strong>

            <Badge variant={status.variant}>
              {status.label}
            </Badge>
          </div>

          <span>
            {session.id || 'No active session'}
          </span>
        </div>
      </div>

      <div className={styles.actions}>
        {canResume ? (
          <Button onClick={onResume}>
            <Play size={17} />
            Resume
          </Button>
        ) : (
          <Button
            onClick={onStart}
            disabled={!canStart}
          >
            <Play size={17} />
            Start Simulation
          </Button>
        )}

        <Button
          variant="outline"
          onClick={onPause}
          disabled={!canPause}
        >
          <Pause size={17} />
          Pause
        </Button>

        <Button
          variant="danger"
          onClick={onStop}
          disabled={!canStop}
        >
          <Square size={16} />
          Stop
        </Button>

        <Button
          variant="outline"
          onClick={onReset}
          disabled={!canReset}
        >
          <RotateCcw size={16} />
          Reset
        </Button>
      </div>
    </Card>
  )
}