/** A reusable call-to-action link or button descriptor. */
export default interface CTA {
  label: string
  href: string
  variant: 'primary' | 'outline' | 'icon'
  ariaLabel?: string
}
