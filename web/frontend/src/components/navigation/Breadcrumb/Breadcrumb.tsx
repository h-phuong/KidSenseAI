import { Link, useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

import { allNavigation } from '../../../app/navigation'

import styles from './Breadcrumb.module.css'

export default function Breadcrumb() {
  const { pathname } = useLocation()

  const currentPage = allNavigation.find(
    (item) => item.path === pathname,
  )

  const label =
    currentPage?.label ||
    (pathname.startsWith('/alerts/')
      ? 'Alert Detail'
      : 'Page')

  return (
    <nav
      className={styles.breadcrumb}
      aria-label="Breadcrumb"
    >
      <Link to="/">Workspace</Link>

      <ChevronRight size={15} />

      <span aria-current="page">
        {label}
      </span>
    </nav>
  )
}