'use client'

import { motion } from 'framer-motion'

import { SectionLabel } from '@/components/ui/SectionLabel'
import { PROCESSO_SECTION_EYEBROW, PROCESSO_SECTION_TITLE, PROCESSO_STEPS } from '@/lib/constants/home'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { STAGGER_CONTAINER, FADE_UP } from '@/lib/constants/animations'

export function ProcessoSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="section-y overflow-hidden">
      <div className="container-x">
        <motion.div
          ref={ref}
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-12 flex flex-col gap-3"
        >
          <motion.div variants={FADE_UP}>
            <SectionLabel label={PROCESSO_SECTION_EYEBROW} />
          </motion.div>
          <motion.h2 variants={FADE_UP} className="font-display text-4xl text-ink md:text-5xl">
            {PROCESSO_SECTION_TITLE}
          </motion.h2>
        </motion.div>

        <div className="grid gap-0 md:grid-cols-4">
          {PROCESSO_STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col gap-4 border-l border-border-subtle py-8 pl-8 first:border-l-0 first:pl-0 md:pr-8"
            >
              <span className="font-display text-5xl leading-none outlined-text-subtle opacity-30">
                {step.number}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-xl text-ink">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
              {index < PROCESSO_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-1/2 hidden -translate-y-1/2 text-gold opacity-30 md:block"
                >
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
