'use client'

import { motion } from 'framer-motion'

import { SectionLabel } from '@/components/ui/SectionLabel'
import {
  TECNOLOGIA_EYEBROW,
  TECNOLOGIA_TITLE,
  PROTEKTO_TITLE,
  PROTEKTO_TEXT,
  SELOS_3RS_TITLE,
  SELOS_3RS_TEXT,
  RESPONSABILIDADE_EYEBROW,
  RESPONSABILIDADE_TITLE,
  RESPONSABILIDADE_TEXT,
} from '@/lib/constants/sobre'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { STAGGER_CONTAINER, FADE_UP } from '@/lib/constants/animations'

export function TecnologiaSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="section-y bg-elevated">
      <div className="container-x">
        <motion.div
          ref={ref}
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="flex flex-col gap-12"
        >
          <div className="flex flex-col gap-4">
            <motion.div variants={FADE_UP}>
              <SectionLabel label={TECNOLOGIA_EYEBROW} />
            </motion.div>
            <motion.h2 variants={FADE_UP} className="font-display text-4xl text-ink md:text-5xl">
              {TECNOLOGIA_TITLE}
            </motion.h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <motion.div
              variants={FADE_UP}
              className="flex flex-col gap-4 border border-border-subtle p-8"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                Certificação
              </span>
              <h3 className="font-display text-2xl text-ink">{PROTEKTO_TITLE}</h3>
              <p className="text-sm leading-relaxed text-muted">{PROTEKTO_TEXT}</p>
            </motion.div>

            <motion.div
              variants={FADE_UP}
              className="flex flex-col gap-4 border border-border-subtle p-8"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                Sustentabilidade
              </span>
              <h3 className="font-display text-2xl text-ink">{SELOS_3RS_TITLE}</h3>
              <p className="text-sm leading-relaxed text-muted">{SELOS_3RS_TEXT}</p>
            </motion.div>
          </div>

          <motion.div
            variants={FADE_UP}
            className="border-t border-border-subtle pt-12"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-16">
              <div className="shrink-0">
                <SectionLabel label={RESPONSABILIDADE_EYEBROW} />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-display text-2xl text-ink">{RESPONSABILIDADE_TITLE}</h3>
                <p className="text-base leading-relaxed text-muted">{RESPONSABILIDADE_TEXT}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
