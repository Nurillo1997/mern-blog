import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './AuthPage.module.css'

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await login(formData)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Xato yuz berdi')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Xush kelibsiz</h1>
        <p className={styles.subtitle}>Akkauntingizga kiring</p>
        {error && <div className={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label}>Email</label>
            <input type="email" name="email" value={formData.email}
              onChange={handleChange} required className={styles.input}
              placeholder="email@example.com" />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Parol</label>
            <input type="password" name="password" value={formData.password}
              onChange={handleChange} required className={styles.input}
              placeholder="••••••••" />
          </div>
          <button type="submit" disabled={loading} className={styles.btnSubmit}>
            {loading ? 'Kirilmoqda...' : 'Kirish'}
          </button>
        </form>
        <p className={styles.footer}>
          Akkaunt yo'qmi?{' '}
          <Link to="/register" className={styles.footerLink}>Ro'yxatdan o'ting</Link>
        </p>
      </div>
    </div>
  )
}

export default LoginPage