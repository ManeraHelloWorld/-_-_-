import StoreMap from '../StoreMap'
import instagram from '../../assets/instagram.svg'
import whatsapp from '../../assets/whatsapp.svg'
import styles from './styles.module.css'

const map = 'https://maps.google.com/maps?q=IThub+College,+Dubininskaya+Ulitsa+96,+Moscow&z=15&hl=en'

export default function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <h2 className="title">Contact</h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <p>Phone</p>
          <a href="tel:+74993506604">+7 (499) 350-66-04</a>
        </div>
        <div className={styles.card}>
          <p>Socials</p>
          <div className={styles.socials}>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              <img src={instagram} alt="Instagram" />
            </a>
            <a href="https://wa.me/74993506604" target="_blank" rel="noreferrer">
              <img src={whatsapp} alt="WhatsApp" />
            </a>
          </div>
        </div>
        <div className={styles.card}>
          <p>Address</p>
          <a href={map} target="_blank" rel="noreferrer">Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</a>
        </div>
        <div className={styles.card}>
          <p>Working Hours</p>
          24 hours a day
        </div>
      </div>
      <StoreMap url={map} />
    </footer>
  )
}
