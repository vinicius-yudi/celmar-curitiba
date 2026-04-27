import { cn } from '@/lib/utils/cn'

interface SectionLabelProps {
  label: string
  className?: string
  vertical?: boolean
}

export function SectionLabel({ label, className, vertical = false }: SectionLabelProps) {
  return (
    <span
      className={cn(
        'text-[10px] font-semibold uppercase tracking-[0.25em] text-gold',
        vertical && '[writing-mode:vertical-rl] rotate-180',
        className
      )}
    >
      {label}
    </span>
  )
}
