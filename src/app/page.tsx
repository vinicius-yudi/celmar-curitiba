import type { Metadata } from 'next'

import { HeroSection } from '@/components/home/HeroSection'
import { ValuePropositionSection } from '@/components/home/ValuePropositionSection'
import { AmbientesGridSection } from '@/components/home/AmbientesGridSection'
import { StatsSection } from '@/components/home/StatsSection'
import { DiferenciaisSection } from '@/components/home/DiferenciaisSection'
import { ProcessoSection } from '@/components/home/ProcessoSection'
import { ContactFormSection } from '@/components/home/ContactFormSection'
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/constants/seo'

export const metadata: Metadata = {
  title: `${SITE_NAME} — Móveis Planejados Premium em Curitiba`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValuePropositionSection />
      <AmbientesGridSection />
      <StatsSection />
      <DiferenciaisSection />
      <ProcessoSection />
      <ContactFormSection />
    </>
  )
}
