import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Navbar.module.css'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo}>MERN Blog</Link>
      <div className={styles.nav}>
        {user ? (
          <>
            <span className={styles.userName}>{user.name}</span>
            <Link to="/create-post" className={styles.navLink}>Yozish</Link>
            <button onClick={handleLogout} className={styles.btnOutline}>
              Chiqish
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className={styles.navLink}>Kirish</Link>
            <Link to="/register" className={styles.btnPrimary}>
              Boshlash
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar