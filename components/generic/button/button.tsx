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
      <a
        href={disabled ? undefined : href}
        className={classes}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
      >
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
