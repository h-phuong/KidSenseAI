import logo from '../../../assets/brand/logo.svg'
import logoLight from '../../../assets/brand/logo-light.svg'

import styles from './Brand.module.css'

type BrandVariant =
  | 'light'
  | 'dark'

type BrandSize =
  | 'sm'
  | 'md'
  | 'lg'

type BrandOrientation =
  | 'horizontal'
  | 'vertical'

interface BrandProps {
  variant?: BrandVariant
  size?: BrandSize
  orientation?: BrandOrientation

  compact?: boolean
  showTagline?: boolean

  className?: string
}

export default function Brand({
  variant = 'light',
  size = 'md',
  orientation = 'horizontal',

  compact = false,
  showTagline = true,

  className = '',
}: BrandProps) {
  const logoSource =
    variant === 'dark'
      ? logoLight
      : logo

  const classes = [
    styles.brand,
    styles[variant],
    styles[size],
    styles[orientation],

    compact
      ? styles.compact
      : '',

    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={classes}
      aria-label={compact ? 'KidSense AI' : undefined}
    >
      <div className={styles.logoWrapper}>
        <img
          src={logoSource}
          alt={compact ? 'KidSense AI' : ''}
          className={styles.logo}
        />
      </div>

      {!compact && (
        <div className={styles.content}>
          <span className={styles.name}>
            KidSense AI
          </span>

          {showTagline && (
            <span className={styles.tagline}>
              Intelligent Child Safety
            </span>
          )}
        </div>
      )}
    </div>
  )
}