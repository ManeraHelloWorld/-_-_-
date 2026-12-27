import map from '../../assets/map.png'
import styles from './styles.module.css'

export default function StoreMap({ url }) {
  return (
    <a className={styles.map} href={url} target="_blank" rel="noreferrer">
      <img src={map} alt="IThub College, Dubininskaya Ulitsa, 96, Moscow" loading="lazy" />
    </a>
  )
}
