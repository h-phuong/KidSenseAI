import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

import Card from '../../../../components/common/Card'

import type {
  RiskDistributionItem,
  RiskLevel,
} from '../../types/dashboard.types'

import styles from './RiskDistributionChart.module.css'

interface RiskDistributionChartProps {
  data: RiskDistributionItem[]
}

const colors: Record<RiskLevel, string> = {
  low: '#839958',
  medium: '#D5AB57',
  high: '#B42318',
  unknown: '#ADA77F',
}

export default function RiskDistributionChart({
  data,
}: RiskDistributionChartProps) {
  const total = data.reduce(
    (sum, item) => sum + item.value,
    0,
  )

  const chartData = data.map((item) => ({
    ...item,
  }))

  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <h2>Risk Distribution</h2>

        <p>
          Breakdown of detected risk levels
        </p>
      </header>

      <div className={styles.chartArea}>
        <div
          className={styles.chart}
          aria-label={`Total alerts: ${total}`}
        >
          {total > 0 && (
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius="64%"
                  outerRadius="88%"
                  paddingAngle={3}
                  stroke="none"
                  isAnimationActive={false}
                >
                  {data.map((item) => (
                    <Cell
                      key={item.level}
                      fill={colors[item.level]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    fontSize: '12px',
                    background:
                      'var(--color-surface)',
                    border:
                      '1px solid var(--color-border)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}

          <div className={styles.center}>
            <strong>{total}</strong>
            <span>Total Alerts</span>
          </div>
        </div>
      </div>

      <div className={styles.legend}>
        {data.map((item) => {
          const percentage = total > 0
            ? (item.value / total) * 100
            : 0

          return (
            <div
              className={styles.legendItem}
              key={item.level}
            >
              <span
                className={styles.dot}
                style={{
                  backgroundColor:
                    colors[item.level],
                }}
              />

              <span className={styles.label}>
                {item.label}
              </span>

              <strong>{item.value}</strong>

              <span className={styles.percentage}>
                {percentage.toFixed(1)}%
              </span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}