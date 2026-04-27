'use client'

import Link from 'next/link'

import { motion } from 'framer-motion'

import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'
import {
  VALUE_SECTION_EYEBROW,
  VALUE_SECTION_TITLE,
  VALUE_SECTION_TEXT,
  VALUE_SECTION_CTA,
  VALUE_SECTION_CTA_HREF,
} from '@/lib/constants/home'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { FADE_UP, STAGGER_CONTAINER } from '@/lib/constants/animations'

const GUARANTEE_LABEL = 'Garantia de 5 anos'
const DELIVERY_LABEL = 'Entrega em 24 dias'

export function ValuePropositionSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="section-y overflow-hidden">
      <div className="container-x">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <motion.div
            ref={ref}
            variants={STAGGER_CONTAINER}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-col gap-6"
          >
            <motion.div variants={FADE_UP}>
              <SectionLabel label={VALUE_SECTION_EYEBROW} />
            </motion.div>

            <motion.h2
              variants={FADE_UP}
              className="font-display text-4xl leading-tight text-ink md:text-5xl"
            >
              {VALUE_SECTION_TITLE}
            </motion.h2>

            <motion.p variants={FADE_UP} className="text-base leading-relaxed text-muted">
              {VALUE_SECTION_TEXT}
            </motion.p>

            <motion.div variants={FADE_UP} className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="h-px w-6 bg-gold" />
                <span className="text-sm text-muted">{GUARANTEE_LABEL}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-px w-6 bg-gold" />
                <span className="text-sm text-muted">{DELIVERY_LABEL}</span>
              </div>
            </motion.div>

            <motion.div variants={FADE_UP}>
              <Link href={VALUE_SECTION_CTA_HREF}>
                <Button variant="outline">{VALUE_SECTION_CTA}</Button>
              </Link>
            </motion.div>
          </motion.div>

          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-card">
              <div className="h-full w-full bg-gradient-to-br from-elevated to-card" />
            </div>
            <div className="absolute -bottom-4 -left-4 h-32 w-32 border border-gold opacity-20" />
          </div>
        </div>
      </div>
    </section>
  )
}
