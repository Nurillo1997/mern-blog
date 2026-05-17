import { useState, useEffect } from 'react'
import { getAllPosts } from '../services/postService'

const HomePage = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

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
      <h1>Blog Postlar</h1>
      {posts.length === 0 ? (
        <p style={{ marginTop: '1rem' }}>Hali post yo'q.</p>
      ) : (
        posts.map((post) => (
          <div key={post._id} style={{
            background: '#fff',
            padding: '1.5rem',
            marginTop: '1rem',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <h2>{post.title}</h2>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>
              {post.content.substring(0, 150)}...
            </p>
          </div>
        ))
      )}
    </div>
  )
}

export default HomePage