import { useState } from 'react'

import {
  Camera,
  Mic,
  Brain,
  Server,
  Monitor,
  Activity,
  ListFilter,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

import Card from '../../../../components/common/Card'

import type {
  MonitoringEvent,
  EventSource,
} from '../../types/monitoring.types'

import {
  formatTime,
  formatSegmentId,
} from '../../utils/formatters'

import styles from './EventFeed.module.css'

interface EventFeedProps {
  events: MonitoringEvent[]
}

const sourceLabels: Record<EventSource, string> = {
  monitoring: 'Monitoring',
  stt: 'STT Engine',
  'ai-agent': 'AI Agent',
  backend: 'Backend API',
  website: 'Website',
  system: 'System',
}

const sourceIcons: Record<EventSource, LucideIcon> = {
  monitoring: Camera,
  stt: Mic,
  'ai-agent': Brain,
  backend: Server,
  website: Monitor,
  system: Activity,
}

export default function EventFeed({
  events,
}: EventFeedProps) {
  const [source, setSource] =
    useState<EventSource | 'all'>('all')

  const filteredEvents = source === 'all'
    ? events
    : events.filter(
        (event) => event.source === source,
      )

  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <div>
          <h2>Realtime Event Feed</h2>

          <p>
            Monitoring and processing events
          </p>
        </div>

        <div className={styles.filter}>
          <ListFilter size={17} />

          <select
            value={source}
            aria-label="Filter events by source"
            onChange={(event) =>
              setSource(
                event.target.value as EventSource | 'all',
              )
            }
          >
            <option value="all">
              All Sources
            </option>

            {Object.entries(sourceLabels).map(
              ([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ),
            )}
          </select>
        </div>
      </header>

      <div className={styles.summary}>
        {filteredEvents.length} retained events
      </div>

      {filteredEvents.length === 0 ? (
        <div className={styles.empty}>
          <Activity size={35} />

          <p>No matching events available.</p>
        </div>
      ) : (
        <div className={styles.list}>
          {filteredEvents.map((event) => {
            const Icon = sourceIcons[event.source]

            return (
              <article
                key={event.id}
                className={styles.event}
              >
                <div
                  className={[
                    styles.icon,
                    styles[event.severity],
                  ].join(' ')}
                >
                  <Icon size={18} />
                </div>

                <div className={styles.content}>
                  <strong>{event.message}</strong>

                  <div className={styles.metadata}>
                    <span>
                      {sourceLabels[event.source]}
                    </span>

                    {event.segmentId && (
                      <span>
                        {formatSegmentId(event.segmentId)}
                      </span>
                    )}
                  </div>
                </div>

                <time
                  className={styles.time}
                  dateTime={event.timestamp}
                >
                  {formatTime(event.timestamp)}
                </time>
              </article>
            )
          })}
        </div>
      )}
    </Card>
  )
}