import {
  Search,
  ListFilter,
  RotateCcw,
} from 'lucide-react'

import Card from '../../../../components/common/Card'
import Input from '../../../../components/common/Input'

import type {
  AlertFilters as Filters,
} from '../../types/alert.types'

import styles from '../AlertComponents.module.css'

interface AlertFiltersProps {
  filters: Filters
  categories: string[]
  onChange: (changes: Partial<Filters>) => void
  onReset: () => void
}

export default function AlertFilters({
  filters,
  categories,
  onChange,
  onReset,
}: AlertFiltersProps) {
  return (
    <Card className={styles.filterCard}>
      <div className={styles.sectionHeader}>
        <div className={styles.inline}>
          <ListFilter size={20} />
          <h2>Filter Alerts</h2>
        </div>

        <button
          type="button"
          className={styles.textButton}
          onClick={onReset}
        >
          <RotateCcw size={16} />
          Reset filters
        </button>
      </div>

      <Input
        value={filters.search}
        placeholder="Search alerts, transcript, category..."
        aria-label="Search alerts"
        icon={<Search size={18} />}
        onChange={(event) =>
          onChange({
            search: event.target.value,
          })
        }
      />

      <div className={styles.filterGrid}>
        <label className={styles.field}>
          <span>Risk Level</span>

          <select
            value={filters.riskLevel}
            onChange={(event) =>
              onChange({
                riskLevel:
                  event.target.value as Filters['riskLevel'],
              })
            }
          >
            <option value="all">All Risks</option>
            <option value="high">High Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="low">Low Risk</option>
            <option value="unknown">Unknown</option>
          </select>
        </label>

        <label className={styles.field}>
          <span>Category</span>

          <select
            value={filters.category}
            onChange={(event) =>
              onChange({
                category: event.target.value,
              })
            }
          >
            <option value="all">All Categories</option>

            {categories.map((category) => (
              <option
                key={category}
                value={category}
              >
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          <span>Review Status</span>

          <select
            value={filters.reviewStatus}
            onChange={(event) =>
              onChange({
                reviewStatus:
                  event.target.value as Filters['reviewStatus'],
              })
            }
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
            <option value="dismissed">Dismissed</option>
          </select>
        </label>

        <label className={styles.field}>
          <span>Read Status</span>

          <select
            value={filters.readStatus}
            onChange={(event) =>
              onChange({
                readStatus:
                  event.target.value as Filters['readStatus'],
              })
            }
          >
            <option value="all">All Alerts</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
        </label>

        <label className={styles.field}>
          <span>Sort By</span>

          <select
            value={filters.sort}
            onChange={(event) =>
              onChange({
                sort:
                  event.target.value as Filters['sort'],
              })
            }
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="risk-high">Highest Risk</option>
            <option value="risk-low">Lowest Risk</option>
          </select>
        </label>
      </div>
    </Card>
  )
}