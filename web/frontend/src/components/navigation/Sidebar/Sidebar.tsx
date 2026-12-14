import { NavLink } from 'react-router-dom'
import { X } from 'lucide-react'

import Brand from '../Brand'
import Avatar from '../../common/Avatar'

import {
  mainNavigation,
  secondaryNavigation,
} from '../../../app/navigation'

import type {
  NavigationItem,
} from '../../../app/navigation'

import styles from './Sidebar.module.css'

interface SidebarProps {
  collapsed: boolean
  mobileOpen: boolean
  onClose: () => void
}

export default function Sidebar({
  collapsed,
  mobileOpen,
  onClose,
}: SidebarProps) {
  const renderNavigation = (
    items: NavigationItem[],
  ) => (
    items.map((item) => {
      const Icon = item.icon

      return (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === '/'}
          title={item.label}
          aria-label={item.label}
          onClick={onClose}
          className={({ isActive }) =>
            [
              styles.link,
              isActive ? styles.active : '',
            ].filter(Boolean).join(' ')
          }
        >
          <Icon size={20} />

          <span className={styles.linkLabel}>
            {item.label}
          </span>
        </NavLink>
      )
    })
  )

  return (
    <aside
      id="app-sidebar"
      className={[
        styles.sidebar,
        collapsed ? styles.collapsed : '',
        mobileOpen ? styles.mobileOpen : '',
      ].filter(Boolean).join(' ')}
    >
      <header className={styles.brandArea}>
        <NavLink
          to="/"
          onClick={onClose}
          aria-label="KidSense AI home"
        >
          <div className={styles.fullBrand}>
            <Brand
              variant="dark"
              size="sm"
            />
          </div>

          <div className={styles.compactBrand}>
            <Brand
              variant="dark"
              size="sm"
              compact
            />
          </div>
        </NavLink>

        <button
          type="button"
          className={styles.mobileClose}
          onClick={onClose}
          aria-label="Close navigation"
        >
          <X size={20} />
        </button>
      </header>

      <nav
        className={styles.navigation}
        aria-label="Main navigation"
      >
        <span className={styles.sectionLabel}>
          Workspace
        </span>

        {renderNavigation(mainNavigation)}

        <span className={styles.sectionLabel}>
          Preferences
        </span>

        {renderNavigation(secondaryNavigation)}
      </nav>

      <footer className={styles.footer}>
        <Avatar
          name="KidSense Team"
          size="md"
        />

        <div className={styles.profile}>
          <strong>KidSense Team</strong>
          <span>Demo Workspace</span>
        </div>
      </footer>
    </aside>
  )
}