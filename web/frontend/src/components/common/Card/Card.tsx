import type { HTMLAttributes } from 'react'

import styles from './Card.module.css'

interface CardProps
  extends HTMLAttributes<HTMLElement> {
  elevated?: boolean
}

export default function Card({
  elevated = false,
  className = '',
  children,
  ...props
}: CardProps) {
  const classes = [
    styles.card,
    elevated ? styles.elevated : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section className={classes} {...props}>
      {children}
    </section>
  )
}