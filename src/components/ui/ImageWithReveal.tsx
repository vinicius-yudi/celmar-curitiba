'use client'

import Image from 'next/image'

import { motion } from 'framer-motion'

import { useScrollReveal } from '@/hooks/useScrollReveal'
import { cn } from '@/lib/utils/cn'

interface ImageWithRevealProps {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  priority?: boolean
}

export function ImageWithReveal({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
}: ImageWithRevealProps) {
  const { ref, isInView } = useScrollReveal()

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <motion.div
        initial={{ scale: 1.08 }}
        animate={isInView ? { scale: 1 } : { scale: 1.08 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="h-full w-full"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          className="h-full w-full object-cover"
        />
      </motion.div>
      <motion.div
        initial={{ scaleY: 1, originY: 0 }}
        animate={isInView ? { scaleY: 0 } : { scaleY: 1 }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 bg-bg"
      />
    </div>
  )
}
