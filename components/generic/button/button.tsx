import styles from './button.module.scss'
import type ButtonProps from './button.interface'

const Button = ({
  label,
  variant = 'primary',
  href,
  onClick,
  disabled = false,
  className = '',
  ariaLabel,
}: ButtonProps) => {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ')

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {label}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {label}
    </button>
  )
}

export default Button
