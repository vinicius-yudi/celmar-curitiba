import Link from 'next/link'

import { SectionLabel } from '@/components/ui/SectionLabel'
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  BUSINESS_HOURS,
  WHATSAPP_URL,
} from '@/lib/constants/contato'

const INFO_EYEBROW = 'Onde estamos'
const HOURS_LABEL = 'Horário de atendimento'
const WHATSAPP_LABEL = 'Atendimento imediato via WhatsApp'

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-10">
      <div>
        <SectionLabel label={INFO_EYEBROW} className="mb-4 block" />
        <address className="not-italic">
          <p className="text-base text-muted">{CONTACT_ADDRESS}</p>
        </address>
      </div>

      <div className="flex flex-col gap-3">
        <Link
          href={CONTACT_PHONE_HREF}
          className="font-display text-2xl text-ink transition-colors hover:text-gold"
        >
          {CONTACT_PHONE_DISPLAY}
        </Link>
        <Link
          href={CONTACT_EMAIL_HREF}
          className="text-sm text-muted transition-colors hover:text-gold"
        >
          {CONTACT_EMAIL}
        </Link>
      </div>

      <div className="border-t border-border-subtle pt-6">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          {HOURS_LABEL}
        </p>
        <ul className="space-y-2">
          {BUSINESS_HOURS.map((item) => (
            <li key={item.days} className="flex justify-between gap-8 text-sm">
              <span className="text-muted">{item.days}</span>
              <span className="text-ink">{item.hours}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-gold"
      >
        <span className="h-px w-6 bg-gold" />
        {WHATSAPP_LABEL}
      </Link>
    </div>
  )
}
