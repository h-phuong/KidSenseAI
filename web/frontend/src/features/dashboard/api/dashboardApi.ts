import { createMockDashboard } from '../mocks/dashboard.mock'

import type {
  DashboardData,
  DashboardPeriod,
} from '../types/dashboard.types'

export async function getDashboardData(
  period: DashboardPeriod,
): Promise<DashboardData> {
  return createMockDashboard(period)
}