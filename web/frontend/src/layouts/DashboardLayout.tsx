import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'

import Sidebar
  from '../components/navigation/Sidebar/Sidebar'

import Header
  from '../components/navigation/Header/Header'

import {
  useSimulation,
} from '../features/live-monitoring/hooks/useSimulation'

import styles from './DashboardLayout.module.css'

export default function DashboardLayout() {
  const [collapsed, setCollapsed] =
    useState(false)

  const [mobileOpen, setMobileOpen] =
    useState(false)

  // Run simulation throughout the dashboard workspace.
  useSimulation()

  function toggleSidebar() {
    if (
      window.matchMedia('(max-width: 900px)').matches
    ) {
      setMobileOpen((previous) => !previous)
    } else {
      setCollapsed((previous) => !previous)
    }
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }

    function handleResize() {
      if (window.innerWidth > 900) {
        setMobileOpen(false)
      }
    }

    window.addEventListener(
      'keydown',
      handleKeyDown,
    )

    window.addEventListener(
      'resize',
      handleResize,
    )

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown,
      )

      window.removeEventListener(
        'resize',
        handleResize,
      )
    }
  }, [])

  return (
    <div className={styles.layout}>
      {mobileOpen && (
        <button
          type="button"
          className={styles.backdrop}
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className={styles.workspace}>
        <Header
          onToggleSidebar={toggleSidebar}
        />

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}