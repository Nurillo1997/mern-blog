import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './AuthPage.module.css'

const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await register(formData)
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
        <h1 className={styles.title}>Akkaunt yaratish</h1>
        <p className={styles.subtitle}>Bepul ro'yxatdan o'ting</p>
        {error && <div className={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label}>Ism</label>
            <input type="text" name="name" value={formData.name}
              onChange={handleChange} required className={styles.input}
              placeholder="Ismingiz" />
          </div>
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
              placeholder="Kamida 6 ta belgi" />
          </div>
          <button type="submit" disabled={loading} className={styles.btnSubmit}>
            {loading ? 'Yaratilmoqda...' : 'Akkaunt yaratish'}
          </button>
        </form>
        <p className={styles.footer}>
          Akkaunt bormi?{' '}
          <Link to="/login" className={styles.footerLink}>Kiring</Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage