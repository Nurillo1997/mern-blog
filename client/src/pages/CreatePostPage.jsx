import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createPost } from '../services/postService'
import ImageUpload from '../components/ImageUpload'
import styles from './PostPage.module.css'

const CreatePostPage = () => {
  const [formData, setFormData] = useState({
    title: '', content: '', coverImage: '', isPublished: true, tags: [],
  })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const navigate = useNavigate()

  const [tagInput, setTagInput] = useState('')

const handleTagKeyDown = (e) => {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault()
    const newTag = tagInput.trim().toLowerCase()
    if (newTag && !formData.tags.includes(newTag)) {
      setFormData((prev) => ({ ...prev, tags: [...prev.tags, newTag] }))
    }
    setTagInput('')
  }
}

const removeTag = (tag) => {
  setFormData((prev) => ({ ...prev, tags: prev.tags.filter((t) => t !== tag) }))
}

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
            <label className={styles.label}>Muqova rasmi</label>
            <ImageUpload
              value={formData.coverImage}
              onChange={(url) => setFormData((prev) => ({ ...prev, coverImage: url }))}
              onUploadStart={() => setUploading(true)}
              onUploadEnd={() => setUploading(false)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Mazmun</label>
            <textarea name="content" value={formData.content}
              onChange={handleChange} required rows={14}
              className={styles.textarea}
              placeholder="Maqolangizni yozing..." />
          </div>
          <div className={styles.field}>
  <label className={styles.label}>Tags</label>
  <div className={styles.tagsInput}>
    {formData.tags.map((tag) => (
      <span key={tag} className={styles.tag}>
        #{tag}
        <button type="button" onClick={() => removeTag(tag)}>×</button>
      </span>
    ))}
    <input
      type="text"
      value={tagInput}
      onChange={(e) => setTagInput(e.target.value)}
      onKeyDown={handleTagKeyDown}
      placeholder="Tag yozing, Enter bosing..."
      className={styles.tagInputField}
    />
  </div>
</div>

          <div className={styles.checkboxField}>
            <input type="checkbox" name="isPublished" id="isPublished"
              checked={formData.isPublished} onChange={handleChange} />
            <label htmlFor="isPublished" className={styles.checkboxLabel}>
              Hoziroq chiqarish
            </label>
          </div>
          <div className={styles.btnRow}>
            <button type="submit" disabled={loading || uploading} className={styles.btnSubmit}>
              {uploading ? 'Rasm yuklanmoqda...' : loading ? 'Saqlanmoqda...' : 'Chiqarish'}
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