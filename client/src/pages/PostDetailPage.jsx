import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getPostById, deletePost } from '../services/postService'
import { useAuth } from '../context/AuthContext'

const PostDetailPage = () => {
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await getPostById(id)
        setPost(res.data)
      } catch (err) {
        setError('Post topilmadi')
      } finally {
        setLoading(false)
      }
    }
    fetchPost()
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Postni o\'chirishni tasdiqlaysizmi?')) return
    try {
      await deletePost(id)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'O\'chirishda xato')
    }
  }

  if (loading) return <div style={{ padding: '2rem' }}>Yuklanmoqda...</div>
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>{error}</div>

  const isAuthor = user && post.author && user._id === post.author._id

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      {post.coverImage && (
        <img src={post.coverImage} alt={post.title}
          style={{ width: '100%', height: '300px', objectFit: 'cover',
            borderRadius: '8px', marginBottom: '1.5rem' }} />
      )}
      <div style={{ background: '#fff', padding: '2rem',
        borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>{post.title}</h1>
        <div style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          {post.author?.name} · {new Date(post.createdAt).toLocaleDateString('uz-UZ')}
        </div>

        {isAuthor && (
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Link to={`/edit-post/${post._id}`}
              style={{ padding: '0.5rem 1rem', background: '#4f46e5',
                color: '#fff', borderRadius: '4px' }}>
              Tahrirlash
            </Link>
            <button onClick={handleDelete}
              style={{ padding: '0.5rem 1rem', background: '#ef4444',
                color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              O'chirish
            </button>
          </div>
        )}

        <div style={{ lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>
          {post.content}
        </div>
      </div>
    </div>
  )
}

export default PostDetailPage