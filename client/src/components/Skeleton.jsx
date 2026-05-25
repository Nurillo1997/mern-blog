import styles from './Skeleton.module.css'

export const SkeletonLine = ({ width = '100%', height = '16px' }) => (
  <div className={styles.skeleton} style={{ width, height }} />
)

export const PostCardSkeleton = () => (
  <div className={styles.card}>
    <div className={styles.cardInfo}>
      <SkeletonLine width="120px" height="12px" />
      <SkeletonLine width="80%" height="24px" />
      <SkeletonLine width="100%" height="14px" />
      <SkeletonLine width="90%" height="14px" />
    </div>
    <div className={styles.cardImage} />
  </div>
)

export const PostDetailSkeleton = () => (
  <div className={styles.detail}>
    <SkeletonLine width="100%" height="400px" />
    <SkeletonLine width="70%" height="40px" />
    <SkeletonLine width="150px" height="14px" />
    <div className={styles.detailContent}>
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonLine key={i} width={i % 3 === 2 ? '75%' : '100%'} height="16px" />
      ))}
    </div>
  </div>
)