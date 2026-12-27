import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import logo from '../../assets/logo.svg'
import bag from '../../assets/bag.svg'
import styles from './styles.module.css'

export default function Header() {
  const cart = useSelector(state => state.cart)
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className={styles.header}>
      <div className={`container ${styles.content}`}>
        <Link to="/"><img src={logo} className={styles.logo} alt="Garden Shop" /></Link>
        <nav className={styles.nav} aria-label="Main">
          <Link to="/">Main Page</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/products">All products</Link>
          <Link to="/sales">All sales</Link>
        </nav>
        <Link to="/cart" className={styles.bag} aria-label={`Shopping cart, ${count} items`}>
          <img src={bag} alt="" />
          {count > 0 && <span className={styles.count}>{count}</span>}
        </Link>
      </div>
    </header>
  )
}
