'use client'

import { useState } from 'react'

import Link from 'next/link'

import { motion } from 'framer-motion'

import { NavMenu } from '@/components/layout/NavMenu'
import { NAV_ITEMS, SOCIAL_LINKS } from '@/lib/constants/navigation'
import { cn } from '@/lib/utils/cn'

const LOGO_TEXT_1 = 'Celmar'
const LOGO_TEXT_2 = 'Curitiba'
const MENU_OPEN_LABEL = 'Abrir menu'
const MENU_CLOSE_LABEL = 'Fechar menu'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen((prev) => !prev)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between px-6 md:px-10',
          'border-b border-transparent transition-colors duration-500',
          isMenuOpen && 'border-border-subtle bg-elevated'
        )}
      >
        <Link
          href="/"
          onClick={closeMenu}
          className="flex flex-col leading-none transition-opacity hover:opacity-70"
          aria-label="Celmar Curitiba — Página inicial"
        >
          <span className="font-display text-lg italic text-ink">{LOGO_TEXT_1}</span>
          <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-gold">
            {LOGO_TEXT_2}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted transition-colors duration-300 hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <Link
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Celmar Curitiba"
            className="hidden text-[11px] font-semibold uppercase tracking-[0.15em] text-muted transition-colors hover:text-gold md:block"
          >
            Insta
          </Link>

          <button
            onClick={toggleMenu}
            aria-label={isMenuOpen ? MENU_CLOSE_LABEL : MENU_OPEN_LABEL}
            aria-expanded={isMenuOpen}
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <motion.span
              animate={isMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className="block h-px w-6 bg-ink"
            />
            <motion.span
              animate={isMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.3 }}
              className="block h-px w-4 self-start bg-ink"
            />
            <motion.span
              animate={isMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className="block h-px w-6 bg-ink"
            />
          </button>
        </div>
      </header>

      <NavMenu isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  )
}
