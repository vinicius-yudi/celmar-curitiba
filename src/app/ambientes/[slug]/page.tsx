import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

import { AmbienteHero } from '@/components/ambientes/AmbienteHero'
import { AmbienteGallery } from '@/components/ambientes/AmbienteGallery'
import { AmbientesCrossLinks } from '@/components/ambientes/AmbientesCrossLinks'
import { AMBIENTES, AMBIENTES_SLUGS } from '@/lib/constants/ambientes'
import type { AmbienteSlug } from '@/lib/types/ambiente.types'
import { SITE_NAME, SITE_URL } from '@/lib/constants/seo'

interface PageProps {
  params: { slug: string }
}

export function generateStaticParams() {
  return AMBIENTES_SLUGS.map((slug) => ({ slug }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const isValidSlug = AMBIENTES_SLUGS.includes(params.slug as AmbienteSlug)

  if (!isValidSlug) {
    return { title: 'Ambiente não encontrado' }
  }

  const ambiente = AMBIENTES[params.slug as AmbienteSlug]

  return {
    title: ambiente.title,
    description: `${ambiente.description} — ${SITE_NAME}`,
    alternates: { canonical: `${SITE_URL}/ambientes/${params.slug}` },
  }
}

export default function AmbientePage({ params }: PageProps) {
  const isValidSlug = AMBIENTES_SLUGS.includes(params.slug as AmbienteSlug)

  if (!isValidSlug) {
    notFound()
  }

  const ambiente = AMBIENTES[params.slug as AmbienteSlug]

  return (
    <>
      <AmbienteHero ambiente={ambiente} />
      <AmbienteGallery ambiente={ambiente} />
      <AmbientesCrossLinks currentSlug={ambiente.slug} />
    </>
  )
}
