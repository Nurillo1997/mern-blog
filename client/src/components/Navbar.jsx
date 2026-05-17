import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav style={{ background: '#4f46e5', padding: '1rem 2rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link to="/" style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 'bold' }}>
        MERN Blog
      </Link>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {user ? (
          <>
            <span style={{ color: '#fff' }}>Salom, {user.name}</span>
            <Link to="/create-post" style={{ color: '#fff' }}>Post yozish</Link>
            <button onClick={handleLogout}
              style={{ background: 'transparent', border: '1px solid #fff',
                color: '#fff', padding: '0.25rem 0.75rem', borderRadius: '4px', cursor: 'pointer' }}>
              Chiqish
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#fff' }}>Kirish</Link>
            <Link to="/register" style={{ color: '#fff',
              background: 'rgba(255,255,255,0.2)', padding: '0.25rem 0.75rem', borderRadius: '4px' }}>
              Ro'yxatdan o'tish
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar