import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPostById, updatePost } from '../services/postService'

const EditPostPage = () => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    coverImage: '',
    isPublished: true,
  })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await getPostById(id)
        const { title, content, coverImage, isPublished } = res.data
        setFormData({ title, content, coverImage, isPublished })
      } catch (err) {
        setError('Post topilmadi')
      }
    }
    fetchPost()
  }, [id])

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData({ ...formData, [e.target.name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await updatePost(id, formData)
      navigate(`/posts/${id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Xato yuz berdi')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '700px', margin: '2rem auto', padding: '2rem',
      background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>Postni tahrirlash</h2>
      {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label>Sarlavha</label>
          <input type="text" name="title" value={formData.title}
            onChange={handleChange} required
            style={{ display: 'block', width: '100%', padding: '0.5rem',
              marginTop: '0.25rem', border: '1px solid #ddd', borderRadius: '4px' }} />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Muqova rasmi (URL)</label>
          <input type="text" name="coverImage" value={formData.coverImage}
            onChange={handleChange}
            style={{ display: 'block', width: '100%', padding: '0.5rem',
              marginTop: '0.25rem', border: '1px solid #ddd', borderRadius: '4px' }} />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Mazmun</label>
          <textarea name="content" value={formData.content}
            onChange={handleChange} required rows={10}
            style={{ display: 'block', width: '100%', padding: '0.5rem',
              marginTop: '0.25rem', border: '1px solid #ddd', borderRadius: '4px',
              resize: 'vertical', fontFamily: 'inherit' }} />
        </div>
        <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input type="checkbox" name="isPublished" id="isPublished"
            checked={formData.isPublished} onChange={handleChange} />
          <label htmlFor="isPublished">Chiqarilgan</label>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" disabled={loading}
            style={{ padding: '0.75rem 2rem', background: '#4f46e5',
              color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            {loading ? 'Saqlanmoqda...' : 'Saqlash'}
          </button>
          <button type="button" onClick={() => navigate(`/posts/${id}`)}
            style={{ padding: '0.75rem 2rem', background: '#6b7280',
              color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Bekor qilish
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditPostPage