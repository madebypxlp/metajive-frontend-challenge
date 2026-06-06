'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'
import BlockShell from '@/components/generic/block_shell/block_shell'
import Button from '@/components/generic/button/button'
import styles from './three_up.module.scss'
import type ThreeUpProps from './three_up.interface'
import type Post from '@/interfaces/post'

const ThreeUpBlock = ({ headline, copy, initialPosts = [] }: ThreeUpProps) => {
  const [posts, setPosts] = useState<Post[]>(initialPosts)
  const [isLoading, setIsLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return

    setIsLoading(true)
    try {
      const res = await fetch(`/api/posts?offset=${posts.length}&limit=3`)
      if (!res.ok) throw new Error('Failed to fetch posts')
      const data: { posts: Post[]; total: number; hasMore: boolean } = await res.json()
      setPosts((prev) => [...prev, ...data.posts])
      setHasMore(data.hasMore)
    } catch {
      // silent fail — button stays available for retry
    } finally {
      setIsLoading(false)
    }
  }, [isLoading, hasMore, posts.length])

  return (
    <BlockShell variant="panel">
      <header className={styles.header}>
        {headline && <h2 className={styles.headline}>{headline}</h2>}
        {copy && <p className={styles.copy}>{copy}</p>}
      </header>

      <ul className={styles.grid} role="list">
        {posts.map((post) => (
          <li key={post.id}>
            <article className={styles.card}>
              <a href={post.url} className={styles.cardLink}>
                <figure className={styles.media}>
                  <Image
                    src={post.imageUrl}
                    alt={post.title}
                    width={307}
                    height={171}
                    className={styles.image}
                  />
                </figure>
                <div className={styles.body}>
                  <h3 className={styles.title}>{post.title}</h3>
                  <p className={styles.excerpt}>{post.excerpt}</p>
                </div>
              </a>
            </article>
          </li>
        ))}
        {isLoading &&
          Array.from({ length: 3 }).map((_, i) => (
            <li key={`skeleton-${i}`} aria-hidden="true">
              <div className={styles.skeletonImage} />
              <div className={styles.skeletonTitle} />
              <div className={styles.skeletonExcerpt} />
            </li>
          ))}
      </ul>

      {hasMore && (
        <div className={styles.actions}>
          <Button
            label={isLoading ? 'Loading...' : 'Load more'}
            variant="primary"
            onClick={loadMore}
            disabled={isLoading}
          />
        </div>
      )}

      <hr className={styles.divider} />
    </BlockShell>
  )
}

export default ThreeUpBlock
