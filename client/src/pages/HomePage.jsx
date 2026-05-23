import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getAllPosts } from '../services/postService'
import { useAuth } from '../context/AuthContext'
import styles from './HomePage.module.css'

const HomePage = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { user } = useAuth()

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await getAllPosts()
        setPosts(res.data)
      } catch (err) {
        setError('Postlarni yuklashda xato')
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [])

  if (loading) return <div className={styles.loading}>Yuklanmoqda...</div>
  if (error) return <div className={styles.error}>{error}</div>

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.heading}>So'nggi maqolalar</h1>
        {user && (
          <Link to="/create-post" className={styles.btnWrite}>
            + Yozish
          </Link>
        )}
      </div>

      {posts.length === 0 ? (
        <div className={styles.empty}>
          <p>Hali hech qanday maqola yo'q.</p>
          {user && (
            <Link to="/create-post" className={styles.emptyLink}>
              Birinchi maqolani yozing →
            </Link>
          )}
        </div>
      ) : (
        posts.map((post) => (
          <Link to={`/posts/${post._id}`} key={post._id}>
            <div className={styles.postCard}>
              <div className={styles.postInfo}>
                <div className={styles.postMeta}>
                  {post.author?.name} · {new Date(post.createdAt).toLocaleDateString('uz-UZ')}
                </div>
                <h2 className={styles.postTitle}>{post.title}</h2>
                <p className={styles.postExcerpt}>
                  {post.content.substring(0, 200)}
                </p>
              </div>
              {post.coverImage && (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className={styles.postImage}
                />
              )}
            </div>
          </Link>
        ))
      )}
    </div>
  )
}

export default HomePage