import {
  Camera,
  Mic,
  Brain,
  Server,
  Monitor,
  Activity,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

import Card from '../../../../components/common/Card'
import Badge from '../../../../components/common/Badge'

import type {
  ServiceConnection,
  ConnectionStatus as Status,
  SessionStatus,
} from '../../types/monitoring.types'

import styles from './ConnectionStatus.module.css'

interface ConnectionStatusProps {
  connections: ServiceConnection[]
  sessionStatus: SessionStatus
}

const icons: Record<string, LucideIcon> = {
  monitoring: Camera,
  stt: Mic,
  'ai-agent': Brain,
  backend: Server,
  website: Monitor,
}

const statusConfig: Record<
  Status,
  {
    label: string
    variant: 'success' | 'danger' | 'info' | 'unknown'
  }
> = {
  online: {
    label: 'Simulated Online',
    variant: 'success',
  },
  offline: {
    label: 'Simulated Offline',
    variant: 'danger',
  },
  connecting: {
    label: 'Connecting',
    variant: 'info',
  },
  unknown: {
    label: 'Unknown',
    variant: 'unknown',
  },
}

export default function ConnectionStatus({
  connections,
  sessionStatus,
}: ConnectionStatusProps) {
  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <div>
          <h2>Connection Status</h2>

          <p>
            Simulated service availability
          </p>
        </div>

        <Badge variant="info">
          Not connected to real devices
        </Badge>
      </header>

      <div className={styles.grid}>
        {connections.map((connection) => {
          const Icon =
            icons[connection.id] || Activity

          const status =
            statusConfig[connection.status]

          return (
            <div
              key={connection.id}
              className={styles.service}
            >
              <div className={styles.icon}>
                <Icon size={22} />
              </div>

              <strong>{connection.name}</strong>

              {sessionStatus === 'paused' ? (
                <Badge variant="medium">
                  Simulation Paused
                </Badge>
              ) : (
                <Badge variant={status.variant}>
                  {status.label}
                </Badge>
              )}
            </div>
          )
        })}
      </div>
    </Card>
  )
}