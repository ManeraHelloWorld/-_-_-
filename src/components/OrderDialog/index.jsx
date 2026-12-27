import closeIcon from '../../assets/close.svg'
import { useEffect, useRef } from 'react'
import styles from './styles.module.css'

export default function OrderDialog({ onClose }) {
  const dialog = useRef(null)

  useEffect(() => {
    dialog.current.showModal()
  }, [])

  function closeOutside(event) {
    if (event.target === dialog.current) dialog.current.close()
  }

  return (
    <dialog ref={dialog} className={styles.dialog} onClose={onClose} onClick={closeOutside} aria-labelledby="order-title">
      <div className={styles.message}>
        <button type="button" aria-label="Close" onClick={() => dialog.current.close()}><img src={closeIcon} alt="" /></button>
        <h2 id="order-title">Congratulations!</h2>
        <p>Your order has been successfully placed on the website.</p>
        <p>A manager will contact you shortly to confirm your order.</p>
      </div>
    </dialog>
  )
}
