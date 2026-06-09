import React from 'react'

type ButtonBaseProps = {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'small' | 'medium' | 'large'
  className?: string
  disabled?: boolean
}

type ButtonAsButton = ButtonBaseProps & {
  as?: 'button'
  type?: 'button' | 'submit' | 'reset'
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  href?: never
  target?: never
  rel?: never
}

type ButtonAsAnchor = ButtonBaseProps & {
  as: 'a'
  href: string
  target?: '_blank' | '_self' | '_parent' | '_top'
  rel?: string
  type?: never
  onClick?: never
}

export type ButtonProps = ButtonAsButton | ButtonAsAnchor

export const Button = ({
  as = 'button',
  children,
  variant = 'primary',
  size = 'medium',
  className = '',
  disabled = false,
  ...props
}: ButtonProps) => {
  const variantClasses = {
    primary: 'bg-gradient-to-r from-red-dark to-red-light text-white hover:bg-red-700 min-w-[130px]',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 min-w-[130px]',
    outline: 'border-2 border-red-dark text-white hover:bg-red-600/10 min-w-[130px]'
  }

  const sizeClasses = {
    small: 'px-4 py-4',
    medium: 'px-6 py-6',
    large: 'px-8 py-8'
  }

  const baseClasses = 'rounded font-semibold transition-colors text-center inline-block'
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : ''

  const combinedClassName = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${className}`.trim()

  if (as === 'a') {
    const { href, target, rel, ...anchorProps } = props as ButtonAsAnchor
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : rel}
        className={combinedClassName}
        aria-disabled={disabled}
        {...anchorProps}
      >
        {children}
      </a>
    )
  }

  const { type = 'button', onClick, ...buttonProps } = props as ButtonAsButton
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClassName}
      {...buttonProps}
    >
      {children}
    </button>
  )
}
