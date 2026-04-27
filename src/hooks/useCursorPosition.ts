'use client'

import { useEffect } from 'react'

import { type MotionValue, useMotionValue } from 'framer-motion'

interface CursorPosition {
  x: MotionValue<number>
  y: MotionValue<number>
}

export function useCursorPosition(): CursorPosition {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [x, y])

  return { x, y }
}
