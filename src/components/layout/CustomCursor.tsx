'use client'

import { motion, useSpring, useTransform } from 'framer-motion'

import { useCursorPosition } from '@/hooks/useCursorPosition'
import { useMediaQuery } from '@/hooks/useMediaQuery'

const SPRING_CONFIG = { stiffness: 120, damping: 18, mass: 0.6 }

export function CustomCursor() {
  const isTouchDevice = useMediaQuery('(hover: none)')
  const { x, y } = useCursorPosition()

  const springX = useSpring(x, SPRING_CONFIG)
  const springY = useSpring(y, SPRING_CONFIG)

  const translateX = useTransform(springX, (val) => val - 6)
  const translateY = useTransform(springY, (val) => val - 6)

  if (isTouchDevice) {
    return null
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[99998] h-3 w-3 rounded-full bg-gold mix-blend-difference"
      style={{ translateX, translateY }}
    />
  )
}
