'use client'

import styles from './block_shell.module.scss'
import type BlockShellProps from './block_shell.interface'
import { useSectionReveal } from '@/hooks/use_section_reveal'

const BlockShell = ({ children, variant = 'plain', className = '' }: BlockShellProps) => {
  const ref = useSectionReveal<HTMLElement>()

  return (
    <section ref={ref} className={[styles.shell, className].filter(Boolean).join(' ')}>
      {variant === 'panel' ? (
        <div className={styles.panel}>
          <div className="container">{children}</div>
        </div>
      ) : (
        <div className="container">{children}</div>
      )}
    </section>
  )
}

export default BlockShell
