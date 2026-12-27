import ProductCard from '../ProductCard'
import styles from './styles.module.css'

export default function ProductList({ products }) {
  return (
    <div className={styles.list}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
