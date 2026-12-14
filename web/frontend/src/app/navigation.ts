import {
  LayoutDashboard,
  Radio,
  Bell,
  History,
  Monitor,
  ChartNoAxesCombined,
  Settings,
  Palette,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

export interface NavigationItem {
  label: string
  path: string
  icon: LucideIcon
  description: string
}

export const mainNavigation: NavigationItem[] = [
  {
    label: 'Overview',
    path: '/',
    icon: LayoutDashboard,
    description: 'System overview and monitoring summary',
  },
  {
    label: 'Live Monitoring',
    path: '/live-monitoring',
    icon: Radio,
    description: 'Realtime monitoring and system events',
  },
  {
    label: 'Alert Center',
    path: '/alerts',
    icon: Bell,
    description: 'Review AI alerts and evidence',
  },
  {
    label: 'Session History',
    path: '/history',
    icon: History,
    description: 'Review previous monitoring sessions',
  },
  {
    label: 'Devices',
    path: '/devices',
    icon: Monitor,
    description: 'Manage monitoring devices',
  },
  {
    label: 'Reports',
    path: '/reports',
    icon: ChartNoAxesCombined,
    description: 'Monitoring statistics and analytics',
  },
]

export const secondaryNavigation: NavigationItem[] = [
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
    description: 'System preferences',
  },
  {
    label: 'Design System',
    path: '/design-system',
    icon: Palette,
    description: 'KidSense AI visual guidelines',
  },
]

export const allNavigation = [
  ...mainNavigation,
  ...secondaryNavigation,
]