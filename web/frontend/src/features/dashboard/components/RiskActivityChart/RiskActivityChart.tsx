import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import Card from '../../../../components/common/Card'

import type {
  RiskActivityPoint,
} from '../../types/dashboard.types'

import styles from './RiskActivityChart.module.css'

interface RiskActivityChartProps {
  data: RiskActivityPoint[]
}

export default function RiskActivityChart({
  data,
}: RiskActivityChartProps) {
  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <h2>Risk Activity</h2>

        <p>
          Alert activity by time and risk level
        </p>
      </header>

      {data.length === 0 ? (
        <div className={styles.empty}>
          No activity data available.
        </div>
      ) : (
        <div className={styles.chart}>
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <AreaChart
              data={data}
              margin={{
                top: 12,
                right: 12,
                left: -18,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient
                  id="lowRiskGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#839958"
                    stopOpacity={0.35}
                  />

                  <stop
                    offset="100%"
                    stopColor="#839958"
                    stopOpacity={0.02}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="var(--chart-grid)"
                strokeDasharray="4 4"
                vertical={false}
              />

              <XAxis
                dataKey="time"
                tickLine={false}
                axisLine={false}
                tick={{
                  fontSize: 12,
                  fill: 'var(--color-text-muted)',
                }}
              />

              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                tick={{
                  fontSize: 12,
                  fill: 'var(--color-text-muted)',
                }}
              />

              <Tooltip
                contentStyle={{
                  background:
                    'var(--color-surface)',
                  border:
                    '1px solid var(--color-border)',
                  borderRadius: '10px',
                  fontSize: '12px',
                }}
              />

              <Legend
                wrapperStyle={{
                  fontSize: '12px',
                  paddingTop: '12px',
                }}
              />

              <Area
                type="monotone"
                dataKey="low"
                name="Low Risk"
                stroke="#839958"
                strokeWidth={2.5}
                fill="url(#lowRiskGradient)"
                activeDot={{ r: 5 }}
                isAnimationActive={false}
              />

              <Area
                type="monotone"
                dataKey="medium"
                name="Medium Risk"
                stroke="var(--risk-medium)"
                strokeWidth={2}
                fill="none"
                activeDot={{ r: 5 }}
                isAnimationActive={false}
              />

              <Area
                type="monotone"
                dataKey="high"
                name="High Risk"
                stroke="var(--risk-high)"
                strokeWidth={2}
                fill="none"
                activeDot={{ r: 5 }}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  )
}