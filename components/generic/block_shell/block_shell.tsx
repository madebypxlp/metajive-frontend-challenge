import styles from './block_shell.module.scss'
import type BlockShellProps from './block_shell.interface'

const BlockShell = ({ children, variant = 'plain', className = '' }: BlockShellProps) => (
  <section className={[styles.shell, className].filter(Boolean).join(' ')}>
    {variant === 'panel' ? (
      <div className={styles.panel}>
        <div className="container">{children}</div>
      </div>
    ) : (
      <div className="container">{children}</div>
    )}
  </section>
)

export default BlockShell
