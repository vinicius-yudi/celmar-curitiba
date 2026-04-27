'use client'

import { useEffect, useRef, useState } from 'react'

import { useInView } from 'framer-motion'

interface UseCounterOptions {
  target: number
  duration?: number
  startOnView?: boolean
}

export function useCounter({ target, duration = 2000, startOnView = true }: UseCounterOptions) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-5%' })
  const hasStarted = useRef(false)

  useEffect(() => {
    const shouldStart = startOnView ? isInView : true

    if (!shouldStart || hasStarted.current) {
      return
    }

    hasStarted.current = true
    const startTime = performance.now()
    const easeOutQuad = (t: number) => t * (2 - t)

    const update = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = easeOutQuad(progress)

      setCount(Math.round(easedProgress * target))

      if (progress < 1) {
        requestAnimationFrame(update)
      }
    }

    requestAnimationFrame(update)
  }, [isInView, target, duration, startOnView])

  return { count, ref }
}
