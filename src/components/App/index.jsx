import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Routes, Route, useLocation } from 'react-router-dom'
import { loadCatalog } from '../../store/catalogSlice'
import Header from '../Header'
import Footer from '../Footer'
import HomePage from '../../pages/HomePage'
import CategoriesPage from '../../pages/CategoriesPage'
import ProductsPage from '../../pages/ProductsPage'
import ProductPage from '../../pages/ProductPage'
import CartPage from '../../pages/CartPage'
import NotFoundPage from '../../pages/NotFoundPage'
import styles from './styles.module.css'

export default function App() {
  const status = useSelector(state => state.catalog.status)
  const dispatch = useDispatch()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Header />
      <main>
        {status === 'loading' && <p className={styles.message} role="status">Loading…</p>}
        {status === 'error' && (
          <div className={styles.message} role="alert">
            <p>Could not load the catalog.</p>
            <button className="button" onClick={() => dispatch(loadCatalog())}>Try again</button>
          </div>
        )}
        {status === 'ready' && (
          <Routes key={pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/categories/:categoryId" element={<ProductsPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/sales" element={<ProductsPage sale />} />
            <Route path="/products/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </main>
      <Footer />
    </>
  )
}
