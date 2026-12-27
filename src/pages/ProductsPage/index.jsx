import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import ProductFilters from '../../components/ProductFilters'
import ProductList from '../../components/ProductList'
import { getPrice } from '../../utils'
import NotFoundPage from '../NotFoundPage'
import styles from './styles.module.css'

const initialFilters = { from: '', to: '', discounted: false, sort: 'default' }

export default function ProductsPage({ sale = false }) {
  const { categoryId } = useParams()
  const { products, categories } = useSelector(state => state.catalog)
  const [filters, setFilters] = useState(initialFilters)
  const category = categories.find(item => String(item.id) === categoryId)
  if (categoryId && !category) return <NotFoundPage />

  const title = category?.title || (sale ? 'Discounted items' : 'All products')
  const emptyCategory = category && !products.some(item => item.categoryId === category.id)
  const visible = products.filter(product => {
    if (category && product.categoryId !== category.id) return false
    if ((sale || filters.discounted) && product.discont_price == null) return false
    const price = getPrice(product)
    if (filters.from && price < Number(filters.from)) return false
    if (filters.to && price > Number(filters.to)) return false
    return true
  })

  if (filters.sort === 'low') visible.sort((a, b) => getPrice(a) - getPrice(b))
  if (filters.sort === 'high') visible.sort((a, b) => getPrice(b) - getPrice(a))
  if (filters.sort === 'newest') {
    visible.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt) || b.id - a.id)
  }

  return (
    <section className={`container page ${category ? styles.category : ''}`}>
      <h1 className="title">{title}</h1>
      <ProductFilters filters={filters} setFilters={setFilters} sale={sale} />
      {emptyCategory ? (
        <div className={styles.empty}>
          <p>There are no products in this category yet.</p>
          <Link className="button" to="/products">All products</Link>
        </div>
      ) : visible.length > 0 ? (
        <ProductList products={visible} />
      ) : (
        <div className={styles.empty} role="status">
          <p>No products match these filters.</p>
          <button className="button" onClick={() => setFilters(initialFilters)}>
            Reset filters
          </button>
        </div>
      )}
    </section>
  )
}
