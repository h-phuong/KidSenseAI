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
  PipelineService,
  ConnectionStatus,
} from '../../types/dashboard.types'

import styles from './SystemPipeline.module.css'

interface SystemPipelineProps {
  services: PipelineService[]
}

const serviceIcons: Record<string, LucideIcon> = {
  monitoring: Camera,
  stt: Mic,
  'ai-agent': Brain,
  backend: Server,
  website: Monitor,
}

const statusConfig: Record<
  ConnectionStatus,
  {
    label: string
    variant:
      | 'success'
      | 'danger'
      | 'info'
      | 'unknown'
  }
> = {
  online: {
    label: 'Online',
    variant: 'success',
  },

  offline: {
    label: 'Offline',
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

export default function SystemPipeline({
  services,
}: SystemPipelineProps) {
  const onlineCount = services.filter(
    (service) => service.status === 'online',
  ).length

  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <div>
          <h2>System Pipeline</h2>

          <p>
            Monitoring and AI processing services
          </p>
        </div>

        <span className={styles.summary}>
          {onlineCount}/{services.length} Online
        </span>
      </header>

      <div className={styles.pipeline}>
        {services.map((service) => {
          const Icon =
            serviceIcons[service.id] || Activity

          const status =
            statusConfig[service.status]

          return (
            <article
              key={service.id}
              className={styles.service}
            >
              <div className={styles.serviceHeader}>
                <div className={styles.icon}>
                  <Icon size={22} />
                </div>

                <span
                  className={[
                    styles.indicator,
                    styles[service.status],
                  ].join(' ')}
                  aria-hidden="true"
                />
              </div>

              <strong>{service.name}</strong>

              <p>{service.description}</p>

              <div className={styles.status}>
                <Badge variant={status.variant}>
                  {status.label}
                </Badge>
              </div>
            </article>
          )
        })}
      </div>
    </Card>
  )
}