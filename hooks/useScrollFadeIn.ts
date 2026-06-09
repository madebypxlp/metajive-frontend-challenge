import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { UseScrollFadeInOptions } from '@/interfaces/scroll-animation'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Custom hook for fade-in scroll animations with GSAP
 *
 * @example
 * ```tsx
 * const Component = () => {
 *   const headingRef = useRef(null)
 *   const bodyRef = useRef(null)
 *   const buttonRef = useRef(null)
 *
 *   useScrollFadeIn([headingRef, bodyRef, buttonRef], {
 *     stagger: 0.2,
 *     duration: 1
 *   })
 *
 *   return (
 *     <div>
 *       <h1 ref={headingRef}>Heading</h1>
 *       <p ref={bodyRef}>Body text</p>
 *       <button ref={buttonRef}>CTA</button>
 *     </div>
 *   )
 * }
 * ```
 */
export function useScrollFadeIn(refs: React.RefObject<HTMLElement | null>[], options: UseScrollFadeInOptions = {}) {
  const { stagger = 0.15, duration = 0.8, yOffset = 30, start = 'top 80%', once = true } = options

  // Store the timeline in a ref to clean it up properly
  const timelineRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    // Filter out null refs
    const elements = refs.map((ref) => ref.current).filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    // Create timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: elements[0], // Use first element as trigger
        start,
        toggleActions: once ? 'play none none none' : 'play reverse play reverse',
      },
    })

    // Animate all elements with stagger
    tl.fromTo(
      elements,
      {
        opacity: 0,
        y: yOffset,
      },
      {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease: 'power2.out',
      },
    )

    timelineRef.current = tl

    // Cleanup
    return () => {
      tl.kill()
      timelineRef.current = null
    }
  }, [refs, stagger, duration, yOffset, start, once])
}
