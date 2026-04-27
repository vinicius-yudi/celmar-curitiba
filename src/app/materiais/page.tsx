'use client'

import { useState } from 'react'

import { SectionLabel } from '@/components/ui/SectionLabel'
import { MateriaisTabBar } from '@/components/materiais/MateriaisTabBar'
import { MaterialTabContent } from '@/components/materiais/MaterialTabContent'
import { MATERIAIS, MATERIAIS_HERO_TITLE, MATERIAIS_HERO_SUBTITLE } from '@/lib/constants/materiais'
import type { MaterialTab } from '@/lib/types/material.types'

const PAGE_EYEBROW = 'Qualidade em cada detalhe'

export default function MateriaisPage() {
  const [activeTab, setActiveTab] = useState<MaterialTab>('amadeirado')

  const activeCategory = MATERIAIS.find((m) => m.tab === activeTab)!

  return (
    <>
      <section className="pb-0 pt-32">
        <div className="container-x">
          <SectionLabel label={PAGE_EYEBROW} className="mb-4 block" />
          <h1 className="font-display text-5xl text-ink md:text-7xl">{MATERIAIS_HERO_TITLE}</h1>
          <p className="mt-3 text-base italic text-gold">{MATERIAIS_HERO_SUBTITLE}</p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <MateriaisTabBar
            categories={MATERIAIS}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
          <MaterialTabContent category={activeCategory} />
        </div>
      </section>
    </>
  )
}
