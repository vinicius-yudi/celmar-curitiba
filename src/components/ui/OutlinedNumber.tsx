import { cn } from '@/lib/utils/cn'

interface OutlinedNumberProps {
  number: string
  className?: string
}

export function OutlinedNumber({ number, className }: OutlinedNumberProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none select-none font-display text-[10rem] leading-none',
        'outlined-text-subtle opacity-20',
        className
      )}
    >
      {number}
    </span>
  )
}
