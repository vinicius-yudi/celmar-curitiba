'use client'

import Link from 'next/link'

import { motion } from 'framer-motion'

import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'
import {
  HERO_EYEBROW,
  HERO_TITLE_LINE_1,
  HERO_TITLE_LINE_2,
  HERO_SUBTITLE,
  HERO_CTA_PRIMARY,
  HERO_CTA_PRIMARY_HREF,
  HERO_CTA_SECONDARY,
} from '@/lib/constants/home'
import { WHATSAPP_URL } from '@/lib/constants/contato'
import { LINE_REVEAL, STAGGER_CONTAINER, FADE_UP } from '@/lib/constants/animations'

const SCROLL_LABEL = 'Scroll'
const HERO_YEAR = new Date().getFullYear().toString()

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-bg pb-16 pt-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to bottom right, rgba(201,169,110,0.08) 0%, transparent 60%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none font-display text-[22vw] leading-none outlined-text-subtle opacity-[0.06]"
      >
        {HERO_YEAR}
      </div>

      <div className="container-x relative z-10 flex flex-col gap-8">
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={FADE_UP} className="mb-6">
            <SectionLabel label={HERO_EYEBROW} />
          </motion.div>

          <h1 className="font-display text-6xl leading-[0.95] text-ink md:text-8xl lg:text-[8vw]">
            <span className="block overflow-hidden">
              <motion.span variants={LINE_REVEAL} className="block">
                {HERO_TITLE_LINE_1}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span variants={LINE_REVEAL} className="block italic text-gold">
                {HERO_TITLE_LINE_2}
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={FADE_UP}
            className="mt-6 max-w-md text-base leading-relaxed text-muted"
          >
            {HERO_SUBTITLE}
          </motion.p>

          <motion.div variants={FADE_UP} className="mt-8 flex flex-wrap items-center gap-4">
            <Link href={HERO_CTA_PRIMARY_HREF}>
              <Button variant="primary" size="lg">
                {HERO_CTA_PRIMARY}
              </Button>
            </Link>
            <Link href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg">
                {HERO_CTA_SECONDARY}
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex items-center gap-4"
        >
          <div className="h-px w-12 bg-border-subtle" />
          <SectionLabel label={SCROLL_LABEL} />
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-4 w-px bg-gold"
          />
        </motion.div>
      </div>
    </section>
  )
}
