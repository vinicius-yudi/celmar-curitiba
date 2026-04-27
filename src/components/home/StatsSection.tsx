'use client'

import { motion } from 'framer-motion'

import { SectionLabel } from '@/components/ui/SectionLabel'
import { STATS } from '@/lib/constants/home'
import { useCounter } from '@/hooks/useCounter'
import { FADE_UP, STAGGER_CONTAINER } from '@/lib/constants/animations'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const STATS_EYEBROW = 'Números que falam'

interface StatItemProps {
  value: number
  label: string
  suffix: string
  index: number
}

function StatItem({ value, label, suffix, index }: StatItemProps) {
  const { count, ref } = useCounter({ target: value, duration: 2200 })

  return (
    <motion.div
      ref={ref}
      variants={FADE_UP}
      custom={index}
      className="flex flex-col gap-2 border-b border-border-subtle pb-8 pt-8 first:border-t first:border-border-subtle md:border-b-0 md:border-l md:border-t-0 md:pl-8 md:first:border-l-0 md:first:pl-0"
    >
      <div className="font-display text-5xl text-ink md:text-6xl">
        {count}
        <span className="text-gold">{suffix}</span>
      </div>
      <p className="text-xs uppercase tracking-[0.2em] text-muted">{label}</p>
    </motion.div>
  )
}

export function StatsSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="section-y border-t border-border-subtle">
      <div className="container-x">
        <motion.div
          ref={ref}
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={FADE_UP} className="mb-12">
            <SectionLabel label={STATS_EYEBROW} />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4">
            {STATS.map((stat, index) => (
              <StatItem
                key={stat.label}
                value={stat.value}
                label={stat.label}
                suffix={stat.suffix}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
