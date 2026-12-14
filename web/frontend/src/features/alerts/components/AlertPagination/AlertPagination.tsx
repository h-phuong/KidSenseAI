import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

import styles from '../AlertComponents.module.css'

interface AlertPaginationProps {
  currentPage: number
  totalPages: number
  totalResults: number
  pageSize: number
  onPageChange: (page: number) => void
}

export default function AlertPagination({
  currentPage,
  totalPages,
  totalResults,
  pageSize,
  onPageChange,
}: AlertPaginationProps) {
  const start = totalResults === 0
    ? 0
    : (currentPage - 1) * pageSize + 1

  const end = Math.min(
    currentPage * pageSize,
    totalResults,
  )

  return (
    <footer className={styles.pagination}>
      <span>
        Showing {start}–{end} of {totalResults} alerts
      </span>

      <div className={styles.paginationActions}>
        <button
          type="button"
          className={styles.iconButton}
          disabled={currentPage <= 1}
          onClick={() =>
            onPageChange(currentPage - 1)
          }
          aria-label="Previous page"
        >
          <ChevronLeft size={18} />
        </button>

        <strong>
          {currentPage} / {totalPages}
        </strong>

        <button
          type="button"
          className={styles.iconButton}
          disabled={currentPage >= totalPages}
          onClick={() =>
            onPageChange(currentPage + 1)
          }
          aria-label="Next page"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </footer>
  )
}