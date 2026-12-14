import { Construction } from 'lucide-react'
import { Link } from 'react-router-dom'

import Card from '../../common/Card'
import Badge from '../../common/Badge'

import styles from './PlaceholderPage.module.css'

interface PlaceholderPageProps {
  title: string
  description: string
}

export default function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>

      <Card>
        <div className={styles.empty}>
          <div className={styles.icon}>
            <Construction size={36} />
          </div>

          <Badge variant="info">
            In Development
          </Badge>

          <h2>{title}</h2>

          <p>
            This module will be implemented
            in the next development stages.
          </p>

          <Link to="/" className={styles.back}>
            Back to Overview
          </Link>
        </div>
      </Card>
    </div>
  )
}