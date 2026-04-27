'use client'

import { motion } from 'framer-motion'

import type { MaterialCategory } from '@/lib/types/material.types'
import { STAGGER_CONTAINER, SCALE_UP } from '@/lib/constants/animations'

interface MaterialTabContentProps {
  category: MaterialCategory
}

export function MaterialTabContent({ category }: MaterialTabContentProps) {
  return (
    <div className="py-10">
      <p className="mb-8 max-w-lg text-sm leading-relaxed text-muted">{category.description}</p>

      <motion.div
        key={category.tab}
        variants={STAGGER_CONTAINER}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 gap-4 md:grid-cols-4"
      >
        {category.items.map((item) => (
          <motion.div
            key={item.id}
            variants={SCALE_UP}
            className="group flex flex-col gap-3"
          >
            <div className="aspect-square overflow-hidden bg-card transition-colors duration-300 group-hover:bg-elevated">
              <div className="h-full w-full bg-gradient-to-br from-elevated to-card" />
            </div>
            <div>
              <p className="text-sm font-medium text-ink">{item.name}</p>
              <p className="text-xs text-muted">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
