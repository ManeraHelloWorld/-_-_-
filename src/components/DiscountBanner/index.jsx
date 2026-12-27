import ContactForm from '../ContactForm'
import hands from '../../assets/hands.png'
import styles from './styles.module.css'

export default function DiscountBanner() {
  return (
    <section className={`container ${styles.banner}`}>
      <h2 className="title">5% off on the first order</h2>
      <div className={styles.content}>
        <img src={hands} alt="" loading="lazy" />
        <div className={styles.form}>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
