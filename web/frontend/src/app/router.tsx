import {
  createBrowserRouter,
} from 'react-router-dom'

import DashboardLayout
  from '../layouts/DashboardLayout'

import DashboardPage
  from '../features/dashboard/pages/DashboardPage'

import LiveMonitoringPage
  from '../features/live-monitoring/pages/LiveMonitoringPage'

import AlertCenterPage
  from '../features/alerts/pages/AlertCenterPage'

import AlertDetailPage
  from '../features/alerts/pages/AlertDetailPage'

import DesignSystemPage
  from '../features/design-system/pages/DesignSystemPage'

import PlaceholderPage
  from '../components/feedback/PlaceholderPage/PlaceholderPage'

import { allNavigation } from './navigation'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <DashboardLayout />,

    children: [
      {
        index: true,
        element: <DashboardPage />,
      },

      {
        path: 'live-monitoring',
        element: <LiveMonitoringPage />,
      },

      {
        path: 'alerts',
        element: <AlertCenterPage />,
      },

      {
        path: 'alerts/:id',
        element: <AlertDetailPage />,
      },

      {
        path: 'design-system',
        element: <DesignSystemPage />,
      },

      ...allNavigation
        .filter(
          (item) =>
            item.path !== '/' &&
            item.path !== '/design-system' &&
            item.path !== '/live-monitoring' &&
            item.path !== '/alerts',
        )
        .map((item) => ({
          path: item.path.slice(1),

          element: (
            <PlaceholderPage
              title={item.label}
              description={item.description}
            />
          ),
        })),

      {
        path: '*',

        element: (
          <PlaceholderPage
            title="Page Not Found"
            description="The requested page does not exist."
          />
        ),
      },
    ],
  },

  {
    path: '/login',

    element: (
      <PlaceholderPage
        title="Login"
        description="Authentication is not implemented yet."
      />
    ),
  },
])