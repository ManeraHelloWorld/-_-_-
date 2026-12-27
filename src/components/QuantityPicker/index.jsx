import plusIcon from '../../assets/plus.svg'
import minusIcon from '../../assets/minus.svg'
import styles from './styles.module.css'

export default function QuantityPicker({ quantity, onChange }) {
  return (
    <div className={styles.picker}>
      <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => onChange(quantity - 1)}>
        <img src={minusIcon} alt="" />
      </button>
      <output aria-label="Quantity">{quantity}</output>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(quantity + 1)}>
        <img src={plusIcon} alt="" />
      </button>
    </div>
  )
}
