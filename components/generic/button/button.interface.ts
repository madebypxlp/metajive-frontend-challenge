export default interface ButtonProps {
  label: string
  variant?: 'primary' | 'outline' | 'icon'
  href?: string
  onClick?: () => void
  disabled?: boolean
  className?: string
  ariaLabel?: string
}
