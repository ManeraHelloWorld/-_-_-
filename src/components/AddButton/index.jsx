import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../../store/cartSlice'
import styles from './styles.module.css'

export default function AddButton({ id, quantity = 1 }) {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)

  function addToCart() {
    if (added) return
    dispatch(addItem({ id, quantity }))
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <button
      type="button"
      className={`button ${styles.add}`}
      onClick={addToCart}
      aria-disabled={added}
      aria-live="polite"
    >
      {added ? 'Added' : 'Add to cart'}
    </button>
  )
}
