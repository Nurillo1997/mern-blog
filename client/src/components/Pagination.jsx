import styles from './Pagination.module.css'

const Pagination = ({ pagination, onPageChange }) => {
  const { page, totalPages, hasNextPage, hasPrevPage } = pagination

  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className={styles.container}>
      <button
        className={styles.btn}
        onClick={() => onPageChange(page - 1)}
        disabled={!hasPrevPage}
      >
        ← Oldingi
      </button>

      <div className={styles.pages}>
        {pages.map((p) => (
          <button
            key={p}
            className={`${styles.page} ${p === page ? styles.active : ''}`}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ))}
      </div>

      <button
        className={styles.btn}
        onClick={() => onPageChange(page + 1)}
        disabled={!hasNextPage}
      >
        Keyingi →
      </button>
    </div>
  )
}

export default Pagination