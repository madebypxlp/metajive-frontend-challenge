import styles from './block_shell.module.scss'
import type BlockShellProps from './block_shell.interface'

const BlockShell = ({ children, variant = 'plain', className = '' }: BlockShellProps) => (
  <section className={[styles.shell, className].filter(Boolean).join(' ')}>
    <div className="container">
      {variant === 'panel' ? <div className={styles.panel}>{children}</div> : children}
    </div>
  </section>
)

export default BlockShell
