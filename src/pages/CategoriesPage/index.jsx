import { useSelector } from 'react-redux'
import CategoryList from '../../components/CategoryList'
import styles from './styles.module.css'

export default function CategoriesPage() {
  const categories = useSelector(state => state.catalog.categories)

  return (
    <section className={`container page ${styles.categories}`}>
      <h1 className="title">Categories</h1>
      <CategoryList categories={categories} />
    </section>
  )
}
