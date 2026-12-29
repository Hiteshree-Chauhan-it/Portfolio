// ============================================
// useFadeIn.js — Custom Hook
// Uses IntersectionObserver to detect when
// elements scroll into view and adds the
// 'visible' CSS class to trigger animations.
// ============================================

import { useEffect, useRef } from 'react'

export function useFadeIn(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const reveal = (target) => {
      target.classList.add('visible')
      const children = target.querySelectorAll('.fade-in-child')
      children.forEach((child, i) => {
        child.style.transitionDelay = `${Math.min(i * 0.08, 0.4)}s`
        child.classList.add('visible')
      })
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          reveal(entry.target)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: options.threshold ?? 0.02,
        rootMargin: options.rootMargin ?? '0px 0px -24px 0px',
      }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [options.threshold, options.rootMargin])

  return ref
}
