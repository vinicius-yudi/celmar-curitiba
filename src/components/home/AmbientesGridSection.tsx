'use client'

import Link from 'next/link'

import { motion } from 'framer-motion'

import { SectionLabel } from '@/components/ui/SectionLabel'
import {
  AMBIENTES_SECTION_EYEBROW,
  AMBIENTES_SECTION_TITLE,
  AMBIENTES_SECTION_TEXT,
} from '@/lib/constants/home'
import { AMBIENTES, AMBIENTES_SLUGS, AMBIENTES_SECTION_CTA } from '@/lib/constants/ambientes'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { STAGGER_CONTAINER, FADE_UP, SCALE_UP } from '@/lib/constants/animations'

export function AmbientesGridSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section id="ambientes" className="section-y overflow-hidden">
      <div className="container-x">
        <motion.div
          ref={ref}
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="flex flex-col gap-3">
            <motion.div variants={FADE_UP}>
              <SectionLabel label={AMBIENTES_SECTION_EYEBROW} />
            </motion.div>
            <motion.h2
              variants={FADE_UP}
              className="font-display text-4xl text-ink md:text-5xl"
            >
              {AMBIENTES_SECTION_TITLE}
            </motion.h2>
          </div>
          <motion.p
            variants={FADE_UP}
            className="max-w-sm text-sm leading-relaxed text-muted md:text-right"
          >
            {AMBIENTES_SECTION_TEXT}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-5">
          {AMBIENTES_SLUGS.map((slug, index) => {
            const ambiente = AMBIENTES[slug]
            return (
              <motion.div
                key={slug}
                variants={SCALE_UP}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-5%' }}
                custom={index}
                transition={{ delay: index * 0.08 }}
              >
                <Link
                  href={`/ambientes/${slug}`}
                  className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden bg-card"
                  aria-label={`Ver ${ambiente.shortTitle}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-40" />

                  <div className="relative z-10 p-4 translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {AMBIENTES_SECTION_CTA}
                    </p>
                    <p className="mt-1 font-display text-lg text-ink">{ambiente.shortTitle}</p>
                  </div>

                  <div className="absolute inset-0 border border-gold opacity-0 transition-opacity duration-500 group-hover:opacity-20" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
