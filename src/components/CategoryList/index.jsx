import { Link } from 'react-router-dom'
import styles from './styles.module.css'

export default function CategoryList({ categories }) {
  return (
    <div className={styles.list}>
      {categories.map(category => (
        <Link className={styles.category} key={category.id} to={`/categories/${category.id}`}>
          <img src={'/api' + category.image} alt="" />
          {category.title}
        </Link>
      ))}
    </div>
  )
}
