import { useState, useEffect } from 'react'
import { getComments, addComment, deleteComment } from '../services/commentService'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import styles from './Comments.module.css'

const Comments = ({ postId }) => {
  const [comments, setComments] = useState([])
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const { user } = useAuth()

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await getComments(postId)
        setComments(res.data)
      } catch (err) {
        setError('Izohlarni yuklashda xato')
      } finally {
        setLoading(false)
      }
    }
    fetchComments()
  }, [postId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!content.trim()) return
    setSubmitting(true)
    try {
      const res = await addComment(postId, content)
      setComments([res.data, ...comments])
      setContent('')
    } catch (err) {
      setError(err.response?.data?.message || 'Xato yuz berdi')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (commentId) => {
    if (!window.confirm('Izohni o\'chirishni tasdiqlaysizmi?')) return
    try {
      await deleteComment(postId, commentId)
      setComments(comments.filter((c) => c._id !== commentId))
    } catch (err) {
      setError('O\'chirishda xato')
    }
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>
        Izohlar {comments.length > 0 && <span className={styles.count}>{comments.length}</span>}
      </h3>

      {/* Izoh yozish */}
      {user ? (
        <form onSubmit={handleSubmit} className={styles.form}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Izoh qoldiring..."
            rows={3}
            maxLength={500}
            className={styles.textarea}
          />
          <div className={styles.formFooter}>
            <span className={styles.charCount}>{content.length}/500</span>
            <button
              type="submit"
              disabled={submitting || !content.trim()}
              className={styles.btnSubmit}
            >
              {submitting ? 'Yuborilmoqda...' : 'Yuborish'}
            </button>
          </div>
        </form>
      ) : (
        <div className={styles.loginPrompt}>
          Izoh qoldirish uchun{' '}
          <Link to="/login" className={styles.loginLink}>kiring</Link>
        </div>
      )}

      {error && <p className={styles.error}>{error}</p>}

      {/* Izohlar ro'yxati */}
      {loading ? (
        <p className={styles.loading}>Yuklanmoqda...</p>
      ) : comments.length === 0 ? (
        <p className={styles.empty}>Hali izoh yo'q. Birinchi bo'lib izoh qoldiring!</p>
      ) : (
        <div className={styles.list}>
          {comments.map((comment) => (
            <div key={comment._id} className={styles.comment}>
              <div className={styles.commentHeader}>
                <div className={styles.avatar}>
                  {comment.author?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <span className={styles.authorName}>{comment.author?.name}</span>
                  <span className={styles.date}>
                    {new Date(comment.createdAt).toLocaleDateString('uz-UZ')}
                  </span>
                </div>
                {user && user._id === comment.author?._id && (
                  <button
                    onClick={() => handleDelete(comment._id)}
                    className={styles.btnDelete}
                  >
                    O'chirish
                  </button>
                )}
              </div>
              <p className={styles.commentContent}>{comment.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Comments