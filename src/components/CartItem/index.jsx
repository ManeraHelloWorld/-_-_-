import removeIcon from '../../assets/remove.svg'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { updateQuantity, removeItem } from '../../store/cartSlice'
import { getPrice, money } from '../../utils'
import QuantityPicker from '../QuantityPicker'
import styles from './styles.module.css'

export default function CartItem({ product, quantity }) {
  const dispatch = useDispatch()
  const { id, title, image, price, discont_price } = product
  const link = '/products/' + id

  function changeQuantity(value) {
    dispatch(updateQuantity({ id, quantity: value }))
  }

  return (
    <article className={styles.item}>
      <Link to={link} className={styles.photo}>
        <img src={'/api' + image.replace('-card.png', '-cart.png')} alt={title} />
      </Link>
      <div className={styles.details}>
        <div className={styles.heading}>
          <Link to={link} title={title}>{title}</Link>
          <button type="button" aria-label={'Remove ' + title} onClick={() => dispatch(removeItem(id))}>
            <img src={removeIcon} alt="" />
          </button>
        </div>
        <div className={styles.controls}>
          <QuantityPicker quantity={quantity} onChange={changeQuantity} />
          <div className={styles.prices}>
            <strong>{money(getPrice(product) * quantity)}</strong>
            {discont_price != null && <del>{money(price * quantity)}</del>}
          </div>
        </div>
      </div>
    </article>
  )
}
