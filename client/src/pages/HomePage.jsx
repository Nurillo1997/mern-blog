import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { getAllPosts } from '../services/postService'
import { useAuth } from '../context/AuthContext'
import Pagination from '../components/Pagination'
import { PostCardSkeleton } from '../components/Skeleton'
import styles from './HomePage.module.css'

const HomePage = () => {
  const [posts, setPosts] = useState([])
  const [pagination, setPagination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [activeTag, setActiveTag] = useState('')
  const { user } = useAuth()
  
  const fetchPosts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await getAllPosts(page, 10, search, activeTag)
      setPosts(res.data)
      setPagination(res.pagination)
    } catch (err) {
      setError('Postlarni yuklashda xato')
    } finally {
      setLoading(false)
    }
  }, [page, search, activeTag])

  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  // Search yuborilganda
  const handleSearch = (e) => {
    e.preventDefault()
    setPage(1)
    setSearch(searchInput)
  }

  // Search tozalanganda
  const handleClear = () => {
  setSearchInput('')
  setSearch('')
  setActiveTag('')
  setPage(1)
}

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

      {/* Search */}
      <form onSubmit={handleSearch} className={styles.searchForm}>
        <div className={styles.searchWrapper}>
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Maqola qidiring..."
            className={styles.searchInput}
          />
          {searchInput && (
            <button
              type="button"
              onClick={handleClear}
              className={styles.clearBtn}
            >
              ✕
            </button>
          )}
        </div>
        <button type="submit" className={styles.searchBtn}>
          Qidirish
        </button>
      </form>

      {/* Tag filter */}
{posts.some((p) => p.tags?.length > 0) && (
  <div className={styles.tagFilter}>
    <button
      className={`${styles.tagBtn} ${activeTag === '' ? styles.tagBtnActive : ''}`}
      onClick={() => { setActiveTag(''); setPage(1) }}
    >
      All
    </button>
    {[...new Set(posts.flatMap((p) => p.tags))].map((tag) => (
      <button
        key={tag}
        className={`${styles.tagBtn} ${activeTag === tag ? styles.tagBtnActive : ''}`}
        onClick={() => { setActiveTag(tag); setPage(1) }}
      >
        #{tag}
      </button>
    ))}
  </div>
)}

      {/* Search natijasi */}
      {search && (
        <p className={styles.searchResult}>
          "{search}" bo'yicha {pagination?.total || 0} ta natija
        </p>
      )}

      {/* Postlar */}
      {loading ? (
  <div>
    {Array.from({ length: 5 }).map((_, i) => (
      <PostCardSkeleton key={i} />
    ))}
  </div>
) : error ? (
        <div className={styles.error}>{error}</div>
      ) : posts.length === 0 ? (
        <div className={styles.empty}>
          <p>{search ? 'Hech narsa topilmadi.' : 'Hali hech qanday maqola yo\'q.'}</p>
          {!search && user && (
            <Link to="/create-post" className={styles.emptyLink}>
              Birinchi maqolani yozing →
            </Link>
          )}
        </div>
      ) : (
        <>
          {posts.map((post) => (
            <Link to={`/posts/${post._id}`} key={post._id}>
              <div className={styles.postCard}>
                <div className={styles.postInfo}>
                  <div className={styles.postMeta}>
                    {post.author?.name} · {new Date(post.createdAt).toLocaleDateString('uz-UZ')}
                  </div>
                  <h2 className={styles.postTitle}>{post.title}</h2>
                  <p className={styles.postExcerpt}>
                    {post.tags?.length > 0 && (
  <div className={styles.postTags}>
    {post.tags.map((tag) => (
      <span key={tag} className={styles.postTag}>#{tag}</span>
    ))}
  </div>
)}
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
          ))}

          {pagination && (
            <Pagination
              pagination={pagination}
              onPageChange={(p) => {
                setPage(p)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            />
          )}
        </>
      )}
    </div>
  )
}

export default HomePage