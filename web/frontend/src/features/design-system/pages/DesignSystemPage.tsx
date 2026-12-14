import {
  Bell,
  Radio,
  Palette,
  Shield,
} from 'lucide-react'

import Button from '../../../components/common/Button'
import Card from '../../../components/common/Card'
import Badge from '../../../components/common/Badge'

import Brand from '../../../components/navigation/Brand'

import styles from './DesignSystemPage.module.css'

const brandColors = [
  {
    name: 'Dark Green',
    value: '#0A3323',
    token: '--color-primary',
    description: 'Primary brand color',
  },
  {
    name: 'Moss Green',
    value: '#839958',
    token: '--color-secondary',
    description: 'Secondary accent color',
  },
  {
    name: 'Beige',
    value: '#F7F4D5',
    token: '--color-beige',
    description: 'Main background color',
  },
]

export default function DesignSystemPage() {
  return (
    <main className={styles.page}>

      {/* Header */}

      <header className={styles.header}>
        <Brand
          variant="light"
          size="md"
        />

        <Badge variant="info">
          Design System v1.0
        </Badge>
      </header>

      {/* Introduction */}

      <section className={styles.introduction}>
        <span className={styles.eyebrow}>
          KIDSENSE AI / UI FOUNDATION
        </span>

        <h1>Design System 1.0</h1>

        <p>
          A consistent visual foundation for
          intelligent content monitoring and
          realtime alerts.
        </p>
      </section>

      {/* Brand Identity */}

      <section className={styles.section}>
        <h2>
          <Shield size={22} />
          Brand Identity
        </h2>

        <p className={styles.sectionDescription}>
          Care Shield — protection, intelligence
          and care.
        </p>

        <div className={styles.brandGrid}>
          <Card className={styles.brandDark}>
            <Brand
              variant="dark"
              size="lg"
              orientation="vertical"
            />
          </Card>

          <Card className={styles.brandLight}>
            <Brand
              variant="light"
              size="lg"
              orientation="vertical"
            />
          </Card>
        </div>

        <Card>
          <div className={styles.brandVariants}>
            <div className={styles.brandSample}>
              <Brand
                variant="light"
                size="sm"
              />

              <small>Small</small>
            </div>

            <div className={styles.brandSample}>
              <Brand
                variant="light"
                size="md"
              />

              <small>Medium</small>
            </div>

            <div className={styles.brandSample}>
              <Brand
                variant="light"
                size="lg"
              />

              <small>Large</small>
            </div>

            <div className={styles.brandSample}>
              <Brand
                variant="light"
                size="md"
                compact
              />

              <small>Compact</small>
            </div>
          </div>
        </Card>
      </section>

      {/* Brand Colors */}

      <section className={styles.section}>
        <h2>
          <Palette size={22} />
          Brand Colors
        </h2>

        <div className={styles.colorGrid}>
          {brandColors.map((color) => (
            <Card key={color.value}>
              <div
                className={styles.colorPreview}
                style={{
                  backgroundColor: color.value,
                }}
              />

              <h3>{color.name}</h3>

              <code>{color.value}</code>

              <p>{color.description}</p>

              <code className={styles.token}>
                {color.token}
              </code>
            </Card>
          ))}
        </div>
      </section>

      {/* Typography */}

      <section className={styles.section}>
        <h2>Typography</h2>

        <Card>
          <div className={styles.typography}>
            <h1>Overview Dashboard</h1>

            <h2>Live Monitoring</h2>

            <h3>Alert Review Center</h3>

            <p>
              KidSense AI hỗ trợ phụ huynh
              giám sát và xem xét nội dung
              video có khả năng không phù hợp
              với trẻ em.
            </p>

            <strong className={styles.metric}>
              98.25% · 1.48s
            </strong>

            <small>
              Be Vietnam Pro / Inter
            </small>
          </div>
        </Card>
      </section>

      {/* Button Components */}

      <section className={styles.section}>
        <h2>Button Components</h2>

        <Card>
          <div className={styles.componentRow}>
            <Button>
              <Radio size={18} />
              Live Monitoring
            </Button>

            <Button variant="secondary">
              <Bell size={18} />
              View Alerts
            </Button>

            <Button variant="outline">
              View Details
            </Button>

            <Button variant="danger">
              Remove
            </Button>

            <Button disabled>
              Disabled
            </Button>
          </div>
        </Card>
      </section>

      {/* Risk & System Status */}

      <section className={styles.section}>
        <h2>Risk & System Status</h2>

        <Card>
          <div className={styles.componentRow}>
            <Badge variant="low">
              Low Risk
            </Badge>

            <Badge variant="medium">
              Medium Risk
            </Badge>

            <Badge variant="high">
              High Risk
            </Badge>

            <Badge variant="unknown">
              Unknown
            </Badge>

            <Badge variant="success">
              Online
            </Badge>

            <Badge variant="danger">
              Offline
            </Badge>

            <Badge variant="info">
              Connecting
            </Badge>
          </div>
        </Card>
      </section>

      {/* Footer */}

      <footer className={styles.footer}>
        <Brand
          variant="light"
          size="sm"
          showTagline={false}
        />

        <p>
          Design System 1.0
          <br />
          Frontend UI Foundation
        </p>
      </footer>

    </main>
  )
}