import { Link } from 'react-router-dom'
import { getPrice, money, discount } from '../../utils'
import AddButton from '../AddButton'
import styles from './styles.module.css'

export default function ProductCard({ product }) {
  const onSale = product.discont_price != null

  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        <img src={'/api' + product.image} alt={product.title} loading="lazy" />
        {onSale && <span className={styles.badge}>{discount(product)}</span>}
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>
          <Link to={`/products/${product.id}`} title={product.title}>
            {product.title}
          </Link>
        </h3>
        <div className={styles.price}>
          {money(getPrice(product))}
          {onSale && <del>{money(product.price)}</del>}
        </div>
      </div>
      <div className={styles.buy}>
        <AddButton id={product.id} />
      </div>
    </article>
  )
}
