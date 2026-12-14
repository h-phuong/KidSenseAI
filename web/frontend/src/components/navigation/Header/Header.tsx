import { Link } from 'react-router-dom'

import {
  PanelLeft,
  Bell,
} from 'lucide-react'

import Avatar from '../../common/Avatar'
import SearchBar from '../SearchBar/SearchBar'
import Breadcrumb from '../Breadcrumb/Breadcrumb'

import styles from './Header.module.css'

interface HeaderProps {
  onToggleSidebar: () => void
}

export default function Header({
  onToggleSidebar,
}: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button
          type="button"
          className={styles.iconButton}
          onClick={onToggleSidebar}
          aria-label="Toggle navigation"
          aria-controls="app-sidebar"
        >
          <PanelLeft size={21} />
        </button>

        <div className={styles.breadcrumb}>
          <Breadcrumb />
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.search}>
          <SearchBar />
        </div>

        <Link
          to="/alerts"
          className={styles.iconButton}
          aria-label="Open alert center"
          title="Alert Center"
        >
          <Bell size={21} />
        </Link>

        <div className={styles.separator} />

        <div className={styles.account}>
          <Avatar
            name="KidSense Team"
            size="md"
          />

          <div className={styles.accountInfo}>
            <strong>KidSense Team</strong>
            <span>Demo Account</span>
          </div>
        </div>
      </div>
    </header>
  )
}