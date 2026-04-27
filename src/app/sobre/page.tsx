import type { Metadata } from 'next'

import { SectionLabel } from '@/components/ui/SectionLabel'
import { QuemSomosSection } from '@/components/sobre/QuemSomosSection'
import { TecnologiaSection } from '@/components/sobre/TecnologiaSection'
import { FaqSection } from '@/components/sobre/FaqSection'
import { SOBRE_HERO_TITLE, SOBRE_HERO_SUBTITLE } from '@/lib/constants/sobre'
import { SITE_NAME, SITE_URL } from '@/lib/constants/seo'

export const metadata: Metadata = {
  title: 'Sobre a Celmar',
  description: `Conheça a história da ${SITE_NAME}: mais de 70 anos de excelência em móveis planejados, qualidade premium e compromisso socioambiental.`,
  alternates: { canonical: `${SITE_URL}/sobre` },
}

const PAGE_EYEBROW = 'Nossa história'

export default function SobrePage() {
  return (
    <>
      <section className="pb-0 pt-32">
        <div className="container-x">
          <SectionLabel label={PAGE_EYEBROW} className="mb-4 block" />
          <h1 className="font-display text-5xl text-ink md:text-7xl">{SOBRE_HERO_TITLE}</h1>
          <p className="mt-3 text-base italic text-gold">{SOBRE_HERO_SUBTITLE}</p>
        </div>
      </section>

      <QuemSomosSection />
      <TecnologiaSection />
      <FaqSection />
    </>
  )
}
