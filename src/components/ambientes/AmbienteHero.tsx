'use client'

import { motion } from 'framer-motion'

import { SectionLabel } from '@/components/ui/SectionLabel'
import type { Ambiente } from '@/lib/types/ambiente.types'
import { LINE_REVEAL, STAGGER_CONTAINER, FADE_UP } from '@/lib/constants/animations'

interface AmbienteHeroProps {
  ambiente: Ambiente
}

const KEYWORDS_LABEL = 'Diferenciais'

export function AmbienteHero({ ambiente }: AmbienteHeroProps) {
  return (
    <section className="relative min-h-[60vh] pb-16 pt-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 select-none font-display text-[30vw] leading-none outlined-text-subtle opacity-[0.04]"
      >
        {ambiente.shortTitle.charAt(0)}
      </div>

      <div className="container-x relative z-10">
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          <motion.div variants={FADE_UP}>
            <SectionLabel label="Ambientes" />
          </motion.div>

          <h1 className="font-display text-5xl text-ink md:text-7xl overflow-hidden">
            <motion.span variants={LINE_REVEAL} className="block">
              {ambiente.title}
            </motion.span>
          </h1>

          <motion.p
            variants={FADE_UP}
            className="max-w-lg text-base leading-relaxed text-muted"
          >
            {ambiente.description}
          </motion.p>

          <motion.div variants={FADE_UP} className="flex flex-wrap gap-3 pt-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-subtle mr-2">
              {KEYWORDS_LABEL}
            </span>
            {ambiente.keywords.map((kw) => (
              <span
                key={kw}
                className="border border-border-subtle px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
              >
                {kw}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
