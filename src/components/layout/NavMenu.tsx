'use client'

import Link from 'next/link'

import { AnimatePresence, motion } from 'framer-motion'

import { SOCIAL_LINKS } from '@/lib/constants/navigation'
import { type NavItem } from '@/lib/constants/navigation'
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from '@/lib/constants/contato'
import { STAGGER_CONTAINER, FADE_UP } from '@/lib/constants/animations'

const MENU_LINKS: NavItem[] = [
  { label: 'Início', href: '/' },
  { label: 'Sobre a Celmar', href: '/sobre' },
  { label: 'Cozinha', href: '/ambientes/cozinha' },
  { label: 'Dormitório', href: '/ambientes/dormitorio' },
  { label: 'Sala de Estar', href: '/ambientes/sala-de-estar' },
  { label: 'Banheiros', href: '/ambientes/banheiros' },
  { label: 'Área de Serviço', href: '/ambientes/area-de-servico' },
  { label: 'Materiais', href: '/materiais' },
  { label: 'Contato', href: '/contato' },
]

interface NavMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function NavMenu({ isOpen, onClose }: NavMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-40 flex flex-col bg-elevated"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <motion.nav
            variants={STAGGER_CONTAINER}
            initial="hidden"
            animate="visible"
            className="flex flex-1 flex-col justify-center container-x"
          >
            <ul className="space-y-2" role="list">
              {MENU_LINKS.map((item) => (
                <motion.li key={item.href} variants={FADE_UP}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block overflow-hidden py-2 font-display text-4xl text-ink transition-colors duration-300 hover:text-gold md:text-6xl"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="container-x pb-8 flex items-center justify-between border-t border-border-subtle pt-6"
          >
            <Link
              href={CONTACT_PHONE_HREF}
              className="text-sm text-muted transition-colors hover:text-gold"
            >
              {CONTACT_PHONE_DISPLAY}
            </Link>
            <div className="flex gap-5">
              <Link
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-sm text-muted transition-colors hover:text-gold"
              >
                Instagram
              </Link>
              <Link
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-sm text-muted transition-colors hover:text-gold"
              >
                Facebook
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
