'use client'

import { motion } from 'framer-motion'

import { SectionLabel } from '@/components/ui/SectionLabel'
import {
  QUEM_SOMOS_EYEBROW,
  QUEM_SOMOS_TITLE,
  QUEM_SOMOS_TEXT,
  QUALIDADE_TITLE,
  QUALIDADE_TEXT,
} from '@/lib/constants/sobre'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { STAGGER_CONTAINER, FADE_UP } from '@/lib/constants/animations'

export function QuemSomosSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="section-y">
      <div className="container-x">
        <div className="grid gap-16 md:grid-cols-2">
          <motion.div
            ref={ref}
            variants={STAGGER_CONTAINER}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-col gap-6"
          >
            <motion.div variants={FADE_UP}>
              <SectionLabel label={QUEM_SOMOS_EYEBROW} />
            </motion.div>
            <motion.h2 variants={FADE_UP} className="font-display text-4xl text-ink md:text-5xl">
              {QUEM_SOMOS_TITLE}
            </motion.h2>
            <motion.p variants={FADE_UP} className="text-base leading-relaxed text-muted">
              {QUEM_SOMOS_TEXT}
            </motion.p>
          </motion.div>

          <div className="flex flex-col gap-6 border-l border-border-subtle pl-8 md:pl-12">
            <h3 className="font-display text-2xl text-gold">{QUALIDADE_TITLE}</h3>
            <p className="text-base leading-relaxed text-muted">{QUALIDADE_TEXT}</p>
            <div className="h-px w-16 bg-gold opacity-40" />
            <p className="text-sm uppercase tracking-[0.2em] text-subtle">5 anos de garantia</p>
          </div>
        </div>
      </div>
    </section>
  )
}
