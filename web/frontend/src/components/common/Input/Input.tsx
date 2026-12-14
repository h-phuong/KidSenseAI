import { useId } from 'react'
import type {
  InputHTMLAttributes,
  ReactNode,
} from 'react'

import styles from './Input.module.css'

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  icon?: ReactNode
  error?: string
}

export default function Input({
  label,
  icon,
  error,
  id,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id || generatedId

  return (
    <div className={styles.field}>
      {label && (
        <label
          htmlFor={inputId}
          className={styles.label}
        >
          {label}
        </label>
      )}

      <div
        className={[
          styles.wrapper,
          error ? styles.invalid : '',
        ].join(' ')}
      >
        {icon && (
          <span className={styles.icon}>
            {icon}
          </span>
        )}

        <input
          {...props}
          id={inputId}
          className={`${styles.input} ${className}`}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${inputId}-error` : undefined
          }
        />
      </div>

      {error && (
        <span
          id={`${inputId}-error`}
          className={styles.error}
        >
          {error}
        </span>
      )}
    </div>
  )
}