import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import CategoryList from '../../components/CategoryList'
import ProductList from '../../components/ProductList'
import SectionTitle from '../../components/SectionTitle'
import DiscountBanner from '../../components/DiscountBanner'
import styles from './styles.module.css'

export default function HomePage() {
  const { categories, products } = useSelector(state => state.catalog)
  const sale = products.filter(product => product.discont_price != null)

  const featured = sale.slice(-3).concat(sale.slice(0, -3))

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className="container">
          <h1>Amazing Discounts<br />on Garden Products!</h1>
          <Link className="button" to="/sales">Check out</Link>
        </div>
      </section>
      <section className="container">
        <SectionTitle title="Categories" link="All categories" to="/categories" />
        <CategoryList categories={categories.slice(0, 4)} />
      </section>
      <DiscountBanner />
      <section className="container">
        <SectionTitle title="Sale" link="All sales" to="/sales" />
        <ProductList products={featured.slice(0, 4)} />
      </section>
    </div>
  )
}
