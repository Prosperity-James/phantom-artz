import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

type Variant = 'copper' | 'cream' | 'ghost' | 'dark'

const styles: Record<Variant, string> = {
  copper: 'bg-copper text-cream border-copper',
  cream: 'bg-cream text-forest border-cream',
  ghost: 'bg-transparent text-current border-current/40',
  dark: 'bg-forest text-cream border-forest',
}
// Hover fill colour per variant
const fills: Record<Variant, string> = {
  copper: 'bg-forest-deep',
  cream: 'bg-copper',
  ghost: 'bg-copper',
  dark: 'bg-copper',
}
const hoverText: Record<Variant, string> = {
  copper: 'group-hover:text-cream',
  cream: 'group-hover:text-cream',
  ghost: 'group-hover:text-cream',
  dark: 'group-hover:text-cream',
}

interface Common {
  children: ReactNode
  variant?: Variant
  icon?: 'right' | 'up' | 'none'
  className?: string
}

function Inner({ children, variant = 'copper', icon = 'right' }: Common) {
  const Icon = icon === 'up' ? ArrowUpRight : ArrowRight
  return (
    <>
      {/* Fill that rises from below on hover */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-[101%] rounded-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0 group-focus-visible:translate-y-0 ${fills[variant]}`}
      />
      <span className={`relative z-10 transition-colors duration-300 ${hoverText[variant]}`}>{children}</span>
      {icon !== 'none' && (
        <span className={`relative z-10 grid h-7 w-7 place-items-center overflow-hidden rounded-full bg-current/10 transition-colors duration-300 ${hoverText[variant]}`}>
          <Icon size={15} strokeWidth={2} className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-6 group-hover:opacity-0" />
          <Icon size={15} strokeWidth={2} className="absolute -translate-x-6 opacity-0 transition-all duration-500 ease-[var(--ease-expo)] group-hover:translate-x-0 group-hover:opacity-100" />
        </span>
      )}
    </>
  )
}

const base =
  'group relative inline-flex items-center gap-3 overflow-hidden rounded-full border py-2.5 pl-6 pr-2.5 text-sm font-semibold tracking-wide transition-transform duration-300 ease-[var(--ease-expo)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40'

export function LinkButton({ children, variant = 'copper', icon, className = '', ...rest }: Common & ComponentPropsWithoutRef<'a'>) {
  return (
    <a className={`${base} ${styles[variant]} ${className}`} {...rest}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </a>
  )
}

export function Button({ children, variant = 'copper', icon, className = '', ...rest }: Common & ComponentPropsWithoutRef<'button'>) {
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...rest}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </button>
  )
}
