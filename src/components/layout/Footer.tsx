import Link from 'next/link'

import { NAV_ITEMS, SOCIAL_LINKS } from '@/lib/constants/navigation'
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  WHATSAPP_URL,
} from '@/lib/constants/contato'
import { SITE_NAME } from '@/lib/constants/seo'

const FOOTER_TAGLINE = 'Sofisticação com Estilo'
const FOOTER_LEGAL = `© ${new Date().getFullYear()} ${SITE_NAME}. Todos os direitos reservados.`
const COL_NAV_TITLE = 'Navegação'
const COL_CONTACT_TITLE = 'Contato'
const COL_SOCIAL_TITLE = 'Conecte-se'

const SOCIAL_ITEMS = [
  { label: 'Instagram', href: SOCIAL_LINKS.instagram },
  { label: 'Facebook', href: SOCIAL_LINKS.facebook },
  { label: 'YouTube', href: SOCIAL_LINKS.youtube },
  { label: 'WhatsApp', href: WHATSAPP_URL },
] as const

export function Footer() {
  return (
    <footer className="border-t border-border bg-elevated">
      <div className="container-x py-16">
        <div className="mb-12 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-4xl italic text-ink md:text-5xl">{SITE_NAME}</p>
            <p className="mt-1 text-sm text-muted">{FOOTER_TAGLINE}</p>
          </div>
          <div className="h-px flex-1 bg-border-subtle mx-8 hidden md:block" />
          <p className="text-right text-xs uppercase tracking-[0.2em] text-subtle">
            Curitiba — PR
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 border-t border-border-subtle pt-12 md:grid-cols-4">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              {COL_NAV_TITLE}
            </p>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              {COL_CONTACT_TITLE}
            </p>
            <ul className="space-y-3">
              <li className="text-sm text-muted">{CONTACT_ADDRESS}</li>
              <li>
                <Link
                  href={CONTACT_PHONE_HREF}
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {CONTACT_PHONE_DISPLAY}
                </Link>
              </li>
              <li>
                <Link
                  href={CONTACT_EMAIL_HREF}
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {CONTACT_EMAIL}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              {COL_SOCIAL_TITLE}
            </p>
            <ul className="space-y-3">
              {SOCIAL_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border-subtle pt-6">
          <p className="text-xs text-subtle">{FOOTER_LEGAL}</p>
        </div>
      </div>
    </footer>
  )
}
