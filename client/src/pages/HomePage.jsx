import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getAllPosts } from '../services/postService'
import { useAuth } from '../context/AuthContext'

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

  if (loading) return <div style={{ padding: '2rem' }}>Yuklanmoqda...</div>
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>{error}</div>

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1>Blog Postlar</h1>
        {user && (
          <Link to="/create-post" style={{ padding: '0.5rem 1.25rem',
            background: '#4f46e5', color: '#fff', borderRadius: '4px' }}>
            + Yangi post
          </Link>
        )}
      </div>

      {posts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem',
          background: '#fff', borderRadius: '8px' }}>
          <p style={{ color: '#666' }}>Hali post yo'q.</p>
          {user && (
            <Link to="/create-post" style={{ display: 'inline-block',
              marginTop: '1rem', color: '#4f46e5' }}>
              Birinchi postni yozing!
            </Link>
          )}
        </div>
      ) : (
        posts.map((post) => (
          <Link to={`/posts/${post._id}`} key={post._id}
            style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
            <div style={{ background: '#fff', padding: '1.5rem',
              marginBottom: '1rem', borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s',
              cursor: 'pointer' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              {post.coverImage && (
                <img src={post.coverImage} alt={post.title}
                  style={{ width: '100%', height: '200px',
                    objectFit: 'cover', borderRadius: '4px',
                    marginBottom: '1rem' }} />
              )}
              <h2 style={{ marginBottom: '0.5rem' }}>{post.title}</h2>
              <p style={{ color: '#666', marginBottom: '0.75rem' }}>
                {post.content.substring(0, 150)}...
              </p>
              <div style={{ fontSize: '0.85rem', color: '#999' }}>
                {post.author?.name} · {new Date(post.createdAt).toLocaleDateString('uz-UZ')}
              </div>
            </div>
          </Link>
        ))
      )}
    </div>
  )
}

export default HomePage