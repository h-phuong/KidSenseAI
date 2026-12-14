import {
  createBrowserRouter,
} from 'react-router-dom'

import DashboardLayout
  from '../layouts/DashboardLayout'

import DashboardPage
  from '../features/dashboard/pages/DashboardPage'

import LiveMonitoringPage
  from '../features/live-monitoring/pages/LiveMonitoringPage'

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
        path: 'design-system',
        element: <DesignSystemPage />,
      },

      ...allNavigation
        .filter(
          (item) =>
            item.path !== '/' &&
            item.path !== '/design-system' &&
            item.path !== '/live-monitoring',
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
        path: 'alerts/:id',

        element: (
          <PlaceholderPage
            title="Alert Detail"
            description="Review AI analysis and evidence."
          />
        ),
      },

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