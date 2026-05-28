import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getPostById, deletePost } from '../services/postService'
import { useAuth } from '../context/AuthContext'
import { PostDetailSkeleton } from '../components/Skeleton'
import styles from './PostPage.module.css'
import Comments from '../components/Comments'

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

  if (loading) return <PostDetailSkeleton />
  if (error) return <div className={styles.loading} style={{ color: 'var(--color-danger)' }}>{error}</div>

  const isAuthor = user && post.author && user._id === post.author._id

  return (
    <div className={styles.container}>
      {post.coverImage && (
        <img src={post.coverImage} alt={post.title} className={styles.coverImage} />
      )}
      <h1 className={styles.title}>{post.title}</h1>
      <div className={styles.meta}>
        <span>{post.author?.name}</span>
        <span>·</span>
        <span>{new Date(post.createdAt).toLocaleDateString('uz-UZ')}</span>
      </div>

      {post.tags?.length > 0 && (
  <div className={styles.postTags}>
    {post.tags.map((tag) => (
      <span key={tag} className={styles.postTag}>#{tag}</span>
    ))}
  </div>
)}

      {isAuthor && (
        <div className={styles.actions}>
          <Link to={`/edit-post/${post._id}`} className={styles.btnEdit}>
            Tahrirlash
          </Link>
          <button onClick={handleDelete} className={styles.btnDelete}>
            O'chirish
          </button>
        </div>
      )}
      <div className={styles.content}>{post.content}</div>
      {/* Comments */}
      <Comments postId={post._id} />
    </div>
  )
}

export default PostDetailPage