import type { Metadata } from 'next'

import { ContactInfo } from '@/components/contato/ContactInfo'
import { ContactForm } from '@/components/contato/ContactForm'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SITE_NAME, SITE_URL } from '@/lib/constants/seo'

export const metadata: Metadata = {
  title: 'Contato',
  description: `Entre em contato com a ${SITE_NAME} e receba uma proposta personalizada para o seu projeto de móveis planejados.`,
  alternates: { canonical: `${SITE_URL}/contato` },
}

const PAGE_EYEBROW = 'Fale conosco'
const PAGE_TITLE = 'Entre em contato'
const FORM_TITLE = 'Envie sua mensagem'

export default function ContatoPage() {
  return (
    <>
      <section className="pb-0 pt-32">
        <div className="container-x">
          <SectionLabel label={PAGE_EYEBROW} className="mb-4 block" />
          <h1 className="font-display text-5xl text-ink md:text-7xl">{PAGE_TITLE}</h1>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <div className="grid gap-16 md:grid-cols-2">
            <ContactInfo />
            <div>
              <p className="mb-8 font-display text-2xl text-ink">{FORM_TITLE}</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
