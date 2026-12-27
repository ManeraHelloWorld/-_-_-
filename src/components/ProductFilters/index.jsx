import styles from './styles.module.css'

export default function ProductFilters({ filters, setFilters, sale }) {
  function changeFilter(event) {
    const { name, type, value, checked } = event.target
    const nextValue = type === 'checkbox' ? checked : value
    setFilters({ ...filters, [name]: nextValue })
  }

  return (
    <div className={styles.filters}>
      <div className={styles.range}>
        Price
        <input type="number" min="0" step="0.01" name="from" aria-label="Minimum price"
          placeholder="from" value={filters.from} onChange={changeFilter} />
        <input type="number" min="0" step="0.01" name="to" aria-label="Maximum price"
          placeholder="to" value={filters.to} onChange={changeFilter} />
      </div>
      {!sale && (
        <label>
          Discounted items
          <input type="checkbox" name="discounted" checked={filters.discounted} onChange={changeFilter} />
        </label>
      )}
      <label className={styles.sort}>
        Sorted
        <select name="sort" value={filters.sort} onChange={changeFilter}>
          <option value="default">by default</option>
          <option value="newest">newest</option>
          <option value="high">price: high-low</option>
          <option value="low">price: low-high</option>
        </select>
      </label>
    </div>
  )
}
