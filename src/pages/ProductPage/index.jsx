import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import QuantityPicker from '../../components/QuantityPicker'
import AddButton from '../../components/AddButton'
import { getPrice, money, discount } from '../../utils'
import NotFoundPage from '../NotFoundPage'
import styles from './styles.module.css'

export default function ProductPage() {
  const { id } = useParams()
  const products = useSelector(state => state.catalog.products)
  const product = products.find(item => String(item.id) === id)
  const [quantity, setQuantity] = useState(1)
  if (!product) return <NotFoundPage />

  return (
    <section className={`container page ${styles.product}`}>
      <img className={styles.photo} src={'/api' + product.image.replace('-card.png', '-large.png')} alt={product.title} />
      <div className={styles.details}>
        <h1>{product.title}</h1>
        <div className={styles.prices}>
          <strong>{money(getPrice(product))}</strong>
          {product.discont_price != null && (
            <>
              <del>{money(product.price)}</del>
              <span>{discount(product)}</span>
            </>
          )}
        </div>
        <div className={styles.actions}>
          <QuantityPicker quantity={quantity} onChange={setQuantity} />
          <AddButton id={product.id} quantity={quantity} />
        </div>
        <div className={styles.description}>
          <h2>Description</h2>
          <div className={styles.text} tabIndex={0}>
            {product.description.replaceAll('\\', '').split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
