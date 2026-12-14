import type { LucideIcon } from 'lucide-react'

import Card from '../../../../components/common/Card'

import styles from './MetricCard.module.css'

interface MetricCardProps {
  label: string
  value: number | string
  description: string
  icon: LucideIcon
  variant?: 'default' | 'danger' | 'warning'
}

export default function MetricCard({
  label,
  value,
  description,
  icon: Icon,
  variant = 'default',
}: MetricCardProps) {
  return (
    <Card
      className={[
        styles.metric,
        styles[variant],
      ].join(' ')}
    >
      <div className={styles.labelRow}>
        <span className={styles.icon}>
          <Icon size={20} />
        </span>

        <span>{label}</span>
      </div>

      <strong className={styles.value}>
        {value}
      </strong>

      <p className={styles.description}>
        {description}
      </p>
    </Card>
  )
}