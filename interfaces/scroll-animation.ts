/**
 * Options for scroll-based fade-in animations
 */
export interface UseScrollFadeInOptions {
  /**
   * Stagger delay between elements (in seconds)
   * @default 0.15
   */
  stagger?: number

  /**
   * Animation duration for each element (in seconds)
   * @default 0.8
   */
  duration?: number

  /**
   * Distance to move from (in pixels)
   * @default 30
   */
  yOffset?: number

  /**
   * Start position for the ScrollTrigger
   * @default 'top 80%'
   */
  start?: string

  /**
   * Whether to only play once or toggle on scroll
   * @default true
   */
  once?: boolean
}
