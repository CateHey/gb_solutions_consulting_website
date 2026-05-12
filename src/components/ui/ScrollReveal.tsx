'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

type ScrollRevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'left' | 'right'
}

function getInitialTransform(direction: 'up' | 'left' | 'right') {
  switch (direction) {
    case 'left':
      return { opacity: 0, x: -40 }
    case 'right':
      return { opacity: 0, x: 40 }
    case 'up':
    default:
      return { opacity: 0, y: 40 }
  }
}

function getAnimateTransform(direction: 'up' | 'left' | 'right') {
  switch (direction) {
    case 'left':
    case 'right':
      return { opacity: 1, x: 0 }
    case 'up':
    default:
      return { opacity: 1, y: 0 }
  }
}

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: ScrollRevealProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mql.matches)

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={getInitialTransform(direction)}
      whileInView={getAnimateTransform(direction)}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
      viewport={{ once: true, margin: '-100px' }}
    >
      {children}
    </motion.div>
  )
}
