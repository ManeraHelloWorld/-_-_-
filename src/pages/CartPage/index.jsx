import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart } from '../../store/cartSlice'
import { getPrice } from '../../utils'
import SectionTitle from '../../components/SectionTitle'
import CartItem from '../../components/CartItem'
import ContactForm from '../../components/ContactForm'
import OrderDialog from '../../components/OrderDialog'
import styles from './styles.module.css'

export default function CartPage() {
  const dispatch = useDispatch()
  const cart = useSelector(state => state.cart)
  const products = useSelector(state => state.catalog.products)
  const [order, setOrder] = useState(null)
  const rows = order || cart
  const items = rows.map(item => ({
    product: products.find(product => product.id === item.id),
    quantity: item.quantity
  })).filter(item => item.product)

  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + getPrice(item.product) * item.quantity, 0)

  function confirmOrder() {
    setOrder(cart)
    dispatch(clearCart())
  }

  return (
    <div className="container">
      <section className={styles.cart}>
        <SectionTitle title="Shopping cart" link="Back to the store" to="/products" as="h1" />
        {items.length === 0 ? (
          <div className={styles.empty}>
            <p>Looks like you have no items in your basket currently.</p>
            <Link className="button" to="/products">Continue Shopping</Link>
          </div>
        ) : (
          <div className={styles.content}>
            <div className={styles.list}>
              {items.map(({ product, quantity }) => (
                <CartItem key={product.id} product={product} quantity={quantity} />
              ))}
            </div>
            <aside className={styles.summary}>
              <h2>Order details</h2>
              <p>{count} {count === 1 ? 'item' : 'items'}</p>
              <div className={styles.total}>
                <span>Total</span>
                <strong>${total.toFixed(2).replace('.', ',')}</strong>
              </div>
              <ContactForm items={rows} total={total} onSuccess={confirmOrder} />
            </aside>
          </div>
        )}
        {order && <OrderDialog onClose={() => setOrder(null)} />}
      </section>
    </div>
  )
}
