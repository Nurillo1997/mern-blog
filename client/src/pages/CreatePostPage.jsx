import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createPost } from '../services/postService'
import styles from './PostPage.module.css'

const CreatePostPage = () => {
  const [formData, setFormData] = useState({
    title: '', content: '', coverImage: '', isPublished: true,
  })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData({ ...formData, [e.target.name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await createPost(formData)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Xato yuz berdi')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.formCard}>
        <h2 className={styles.formTitle}>Yangi maqola</h2>
        {error && <div className={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label}>Sarlavha</label>
            <input type="text" name="title" value={formData.title}
              onChange={handleChange} required className={styles.input}
              placeholder="Maqola sarlavhasi..." />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Muqova rasmi (URL, ixtiyoriy)</label>
            <input type="text" name="coverImage" value={formData.coverImage}
              onChange={handleChange} className={styles.input}
              placeholder="https://..." />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Mazmun</label>
            <textarea name="content" value={formData.content}
              onChange={handleChange} required rows={14}
              className={styles.textarea}
              placeholder="Maqolangizni yozing..." />
          </div>
          <div className={styles.checkboxField}>
            <input type="checkbox" name="isPublished" id="isPublished"
              checked={formData.isPublished} onChange={handleChange} />
            <label htmlFor="isPublished" className={styles.checkboxLabel}>
              Hoziroq chiqarish
            </label>
          </div>
          <div className={styles.btnRow}>
            <button type="submit" disabled={loading} className={styles.btnSubmit}>
              {loading ? 'Saqlanmoqda...' : 'Chiqarish'}
            </button>
            <button type="button" onClick={() => navigate('/')} className={styles.btnCancel}>
              Bekor qilish
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreatePostPage