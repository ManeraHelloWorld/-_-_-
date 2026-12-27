import four from '../../assets/four.svg'
import { Link } from 'react-router-dom'
import cactus from '../../assets/cactus.webp'
import styles from './styles.module.css'

export default function NotFoundPage() {
  return (
    <section className={`container ${styles.notFound}`}>
      <div className={styles.code} role="img" aria-label="404">
        <img src={four} alt="" />
        <img className={styles.cactus} src={cactus} alt="" />
        <img src={four} alt="" />
      </div>
      <h1 className="title">Page Not Found</h1>
      <p>We’re sorry, the page you requested could not be found.<br />Please go back to the homepage.</p>
      <Link to="/" className="button">Go Home</Link>
    </section>
  )
}
