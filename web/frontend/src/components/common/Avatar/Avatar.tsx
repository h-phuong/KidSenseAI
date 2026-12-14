import { useState } from 'react'

import styles from './Avatar.module.css'

interface AvatarProps {
  name: string
  src?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function Avatar({
  name,
  src,
  size = 'md',
}: AvatarProps) {
  const [failedSource, setFailedSource] =
    useState<string | undefined>()

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase() || '?'

  return (
    <div
      className={`${styles.avatar} ${styles[size]}`}
      role="img"
      aria-label={name}
    >
      {src && failedSource !== src ? (
        <img
          src={src}
          alt=""
          className={styles.image}
          onError={() => setFailedSource(src)}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  )
}