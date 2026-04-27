'use client'

import { cn } from '@/lib/utils/cn'
import type { MaterialTab } from '@/lib/types/material.types'
import type { MaterialCategory } from '@/lib/types/material.types'

interface MateriaisTabBarProps {
  categories: MaterialCategory[]
  activeTab: MaterialTab
  onTabChange: (tab: MaterialTab) => void
}

export function MateriaisTabBar({ categories, activeTab, onTabChange }: MateriaisTabBarProps) {
  return (
    <nav aria-label="Categorias de materiais" className="flex gap-0 overflow-x-auto border-b border-border-subtle">
      {categories.map((category) => (
        <button
          key={category.tab}
          onClick={() => onTabChange(category.tab)}
          aria-current={activeTab === category.tab ? 'true' : undefined}
          className={cn(
            'relative flex-shrink-0 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors duration-300',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset',
            activeTab === category.tab ? 'text-gold' : 'text-muted hover:text-ink'
          )}
        >
          {category.label}
          {activeTab === category.tab && (
            <span className="absolute bottom-0 left-0 right-0 h-px bg-gold" />
          )}
        </button>
      ))}
    </nav>
  )
}
