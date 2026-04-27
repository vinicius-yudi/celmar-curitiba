'use client'

import { useState } from 'react'

import { motion, AnimatePresence } from 'framer-motion'

import { SectionLabel } from '@/components/ui/SectionLabel'
import { FAQ_EYEBROW, FAQ_TITLE, FAQ_ITEMS } from '@/lib/constants/sobre'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { STAGGER_CONTAINER, FADE_UP } from '@/lib/constants/animations'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { ref, isInView } = useScrollReveal()

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="section-y">
      <div className="container-x">
        <motion.div
          ref={ref}
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="flex flex-col gap-12"
        >
          <div className="flex flex-col gap-3">
            <motion.div variants={FADE_UP}>
              <SectionLabel label={FAQ_EYEBROW} />
            </motion.div>
            <motion.h2 variants={FADE_UP} className="font-display text-4xl text-ink md:text-5xl">
              {FAQ_TITLE}
            </motion.h2>
          </div>

          <div className="flex flex-col divide-y divide-border-subtle">
            {FAQ_ITEMS.map((item, index) => (
              <motion.div key={item.question} variants={FADE_UP}>
                <button
                  onClick={() => toggle(index)}
                  aria-expanded={openIndex === index}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span className="text-base font-medium text-ink">{item.question}</span>
                  <span
                    className="mt-1 shrink-0 text-gold transition-transform duration-300"
                    style={{ transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0)' }}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-sm leading-relaxed text-muted">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
