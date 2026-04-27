'use client'

import { useState } from 'react'

import type { Ambiente } from '@/lib/types/ambiente.types'
import { SectionLabel } from '@/components/ui/SectionLabel'

interface AmbienteGalleryProps {
  ambiente: Ambiente
}

const GALLERY_EYEBROW = 'Galeria de projetos'
const EMPTY_MESSAGE = 'As fotos deste ambiente serão adicionadas em breve.'

export function AmbienteGallery({ ambiente }: AmbienteGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  if (ambiente.gallery.length === 0) {
    return (
      <section className="section-y border-t border-border-subtle">
        <div className="container-x">
          <SectionLabel label={GALLERY_EYEBROW} className="mb-8 block" />
          <div className="flex h-40 items-center justify-center border border-border-subtle">
            <p className="text-sm text-muted">{EMPTY_MESSAGE}</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-y border-t border-border-subtle">
      <div className="container-x">
        <SectionLabel label={GALLERY_EYEBROW} className="mb-8 block" />
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
          {ambiente.gallery.map((image, index) => (
            <button
              key={image.src}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Ver foto ${index + 1} — ${image.alt}`}
              className="group aspect-[4/3] overflow-hidden bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <div className="h-full w-full bg-gradient-to-br from-elevated to-card transition-transform duration-700 group-hover:scale-105" />
            </button>
          ))}
        </div>
      </div>

      {selectedIndex !== null && (
        <button
          onClick={() => setSelectedIndex(null)}
          aria-label="Fechar imagem"
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg/95 focus-visible:outline-none"
        >
          <div className="relative max-h-[90vh] max-w-5xl p-4" onClick={(e) => e.stopPropagation()}>
            <div className="aspect-video w-full bg-card" />
            <button
              onClick={() => setSelectedIndex(null)}
              aria-label="Fechar"
              className="absolute right-6 top-6 text-muted transition-colors hover:text-gold"
            >
              ✕
            </button>
          </div>
        </button>
      )}
    </section>
  )
}
