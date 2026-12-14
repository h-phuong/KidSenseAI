import type { ReactNode } from 'react'

import styles from './Badge.module.css'

type BadgeVariant =
  | 'low'
  | 'medium'
  | 'high'
  | 'unknown'
  | 'success'
  | 'danger'
  | 'info'

interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
}

export default function Badge({
  variant = 'unknown',
  children,
}: BadgeProps) {
  return (
    <span
      className={`${styles.badge} ${styles[variant]}`}
    >
      {children}
    </span>
  )
}