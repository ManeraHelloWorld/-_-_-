import { Link } from 'react-router-dom'
import styles from './styles.module.css'

export default function SectionTitle({ title, link, to, as: Heading = 'h2' }) {
  return (
    <div className={styles.heading}>
      <Heading className="title">{title}</Heading>
      <span className={styles.line} />
      <Link to={to} className={styles.link}>{link}</Link>
    </div>
  )
}
