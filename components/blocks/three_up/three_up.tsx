'use client'

import Image from 'next/image'
import BlockShell from '@/components/generic/block_shell/block_shell'
import Button from '@/components/generic/button/button'
import styles from './three_up.module.scss'
import type ThreeUpProps from './three_up.interface'

const ThreeUpBlock = ({ headline, copy, initialPosts = [] }: ThreeUpProps) => (
  <BlockShell variant="panel">
    <header className={styles.header}>
      {headline && <h2 className={styles.headline}>{headline}</h2>}
      {copy && <p className={styles.copy}>{copy}</p>}
    </header>

    <ul className={styles.grid} role="list">
      {initialPosts.map((post) => (
        <li key={post.id}>
          <article className={styles.card}>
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
          </article>
        </li>
      ))}
    </ul>

    <div className={styles.actions}>
      <Button label="Load more" variant="primary" />
    </div>

    <hr className={styles.divider} />
  </BlockShell>
)

export default ThreeUpBlock
