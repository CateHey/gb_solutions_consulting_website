'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { useInView } from 'framer-motion'

type AnimatedCounterProps = {
  value: number
  suffix?: string
  label: string
}

export default function AnimatedCounter({
  value,
  suffix = '',
  label,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [displayValue, setDisplayValue] = useState(0)

  const animate = useCallback(() => {
    const duration = 2000
    const startTime = performance.now()

    function step(currentTime: number) {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(Math.round(eased * value))

      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }, [value])

  useEffect(() => {
    if (isInView) {
      animate()
    }
  }, [isInView, animate])

  return (
    <div ref={ref} className="text-center">
      <span className="text-4xl md:text-5xl font-bold text-white">
        {displayValue}
        {suffix}
      </span>
      <p className="mt-2 text-sm uppercase tracking-wider text-white/80">
        {label}
      </p>
    </div>
  )
}
