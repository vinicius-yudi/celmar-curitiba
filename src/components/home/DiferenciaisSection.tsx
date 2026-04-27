'use client'

import { useState } from 'react'

import { motion, AnimatePresence } from 'framer-motion'

import { SectionLabel } from '@/components/ui/SectionLabel'
import { OutlinedNumber } from '@/components/ui/OutlinedNumber'
import { DIFERENCIAIS } from '@/lib/constants/home'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { STAGGER_CONTAINER, FADE_UP, FADE_IN } from '@/lib/constants/animations'

const SECTION_EYEBROW = 'Por que a Celmar'
const SECTION_TITLE = 'Nossos Diferenciais'

export function DiferenciaisSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const { ref, isInView } = useScrollReveal()
  const active = DIFERENCIAIS[activeIndex]

  return (
    <section className="section-y overflow-hidden bg-elevated">
      <div className="container-x">
        <motion.div
          ref={ref}
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-12 flex flex-col gap-3"
        >
          <motion.div variants={FADE_UP}>
            <SectionLabel label={SECTION_EYEBROW} />
          </motion.div>
          <motion.h2 variants={FADE_UP} className="font-display text-4xl text-ink md:text-5xl">
            {SECTION_TITLE}
          </motion.h2>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-24">
          <div className="flex flex-col">
            {DIFERENCIAIS.map((item, index) => (
              <button
                key={item.number}
                onClick={() => setActiveIndex(index)}
                aria-pressed={activeIndex === index}
                className="group flex items-start gap-6 border-b border-border-subtle py-6 text-left transition-colors duration-300 first:border-t first:border-border-subtle hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span className="mt-1 font-display text-sm italic text-gold opacity-60">
                  {item.number}
                </span>
                <span
                  className={`font-display text-xl transition-colors duration-300 md:text-2xl ${
                    activeIndex === index ? 'text-ink' : 'text-muted'
                  }`}
                >
                  {item.title}
                </span>
                <span className="ml-auto mt-2 text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  →
                </span>
              </button>
            ))}
          </div>

          <div className="relative flex items-center">
            <div className="absolute -top-8 left-0">
              <OutlinedNumber number={active.number} />
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={activeIndex}
                variants={FADE_IN}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                className="relative z-10 text-base leading-relaxed text-muted"
              >
                {active.description}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
