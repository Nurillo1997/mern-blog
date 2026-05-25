import { Link, useNavigate } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

const NotFoundPage = () => {
  const navigate = useNavigate()

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>Sahifa topilmadi</h2>
        <p className={styles.description}>
          Siz qidirayotgan sahifa mavjud emas yoki o'chirilgan.
        </p>
        <div className={styles.actions}>
          <button onClick={() => navigate(-1)} className={styles.btnBack}>
            ← Orqaga
          </button>
          <Link to="/" className={styles.btnHome}>
            Bosh sahifa
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage