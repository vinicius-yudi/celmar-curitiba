import { cn } from '@/lib/utils/cn'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  'aria-label'?: string
}

const VARIANT_CLASSES = {
  primary:
    'bg-gold text-bg hover:bg-gold-light active:bg-gold-dark font-semibold tracking-wide',
  outline:
    'border border-gold text-gold hover:bg-gold hover:text-bg active:bg-gold-dark tracking-wide',
  ghost: 'text-ink hover:text-gold underline-offset-4 hover:underline tracking-wide',
} as const

const SIZE_CLASSES = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-8 py-3.5 text-sm',
  lg: 'px-10 py-4 text-base',
} as const

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  onClick,
  type = 'button',
  disabled = false,
  'aria-label': ariaLabel,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(
        'inline-flex items-center justify-center gap-2 transition-all duration-300',
        'uppercase tracking-[0.12em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </button>
  )
}
