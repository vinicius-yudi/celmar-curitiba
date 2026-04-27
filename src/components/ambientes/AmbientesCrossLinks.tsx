import Link from 'next/link'

import { SectionLabel } from '@/components/ui/SectionLabel'
import { AMBIENTES, AMBIENTES_SLUGS } from '@/lib/constants/ambientes'
import { CROSS_LINKS_TITLE, CROSS_LINKS_TEXT } from '@/lib/constants/ambientes'
import type { AmbienteSlug } from '@/lib/types/ambiente.types'

interface AmbientesCrossLinksProps {
  currentSlug: AmbienteSlug
}

const CROSS_EYEBROW = 'Continue explorando'

export function AmbientesCrossLinks({ currentSlug }: AmbientesCrossLinksProps) {
  const otherSlugs = AMBIENTES_SLUGS.filter((slug) => slug !== currentSlug)

  return (
    <section className="section-y bg-elevated">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-3">
          <SectionLabel label={CROSS_EYEBROW} />
          <h2 className="font-display text-3xl text-ink md:text-4xl">{CROSS_LINKS_TITLE}</h2>
          <p className="max-w-md text-sm leading-relaxed text-muted">{CROSS_LINKS_TEXT}</p>
        </div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {otherSlugs.map((slug) => {
            const ambiente = AMBIENTES[slug]
            return (
              <Link
                key={slug}
                href={`/ambientes/${slug}`}
                className="group flex aspect-[3/4] flex-col justify-end overflow-hidden bg-card p-4"
                aria-label={`Ver ${ambiente.shortTitle}`}
              >
                <div className="translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                  <p className="font-display text-lg text-ink group-hover:text-gold transition-colors duration-300">
                    {ambiente.shortTitle}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Ver ambiente →
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
