'use client'

import { useRef } from 'react'

import { useInView } from 'framer-motion'

interface UseScrollRevealOptions {
  amount?: number | 'some' | 'all'
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, {
    once: true,
    amount: options.amount ?? 0,
  })

  return { ref, isInView }
}
