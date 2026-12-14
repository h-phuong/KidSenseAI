import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'

import Input from '../../common/Input'
import { allNavigation } from '../../../app/navigation'

import styles from './SearchBar.module.css'

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const keyword = query.trim().toLowerCase()

  const results = keyword
    ? allNavigation.filter((item) =>
        item.label.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword),
      )
    : []

  function selectPage(path: string) {
    navigate(path)
    setQuery('')
  }

  return (
    <div className={styles.search}>
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault()

          if (results.length > 0) {
            selectPage(results[0].path)
          }
        }}
      >
        <Input
          value={query}
          onChange={(event) =>
            setQuery(event.target.value)
          }
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setQuery('')
            }
          }}
          placeholder="Search pages..."
          aria-label="Search pages"
          icon={<Search size={18} />}
        />
      </form>

      {keyword && (
        <div className={styles.results}>
          {results.length === 0 ? (
            <p className={styles.empty}>
              No matching pages.
            </p>
          ) : (
            results.map((item) => {
              const Icon = item.icon

              return (
                <button
                  key={item.path}
                  type="button"
                  className={styles.result}
                  onClick={() =>
                    selectPage(item.path)
                  }
                >
                  <Icon size={18} />

                  <span>{item.label}</span>
                </button>
              )
            })
          )}
        </div>
      )}
    </div>
  )
}
