import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef, type CSSProperties, type ReactNode } from 'react'
import { ease } from '../lib/motion'

/* ────────────────────────────────────────────────────────────
   THE PHANTOM ARCH — signature motif
   Arch (portal) + Copper Moon + Orbit
   ──────────────────────────────────────────────────────────── */

/** CSS clip for the arch mask (rounded top, square bottom). */
export const archRadius = '9999px 9999px 0 0'

interface ArchFrameProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
}

/** Masks its children in the arch shape. */
export function ArchFrame({ children, className = '', style }: ArchFrameProps) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ borderRadius: archRadius, ...style }}>
      {children}
    </div>
  )
}

/** Outline-only arch drawn with SVG; strokes itself in when visible. */
export function ArchOutline({
  className = '',
  stroke = 'var(--color-cream)',
  width = 1.25,
  delay = 0,
}: {
  className?: string
  stroke?: string
  width?: number
  delay?: number
}) {
  return (
    <svg className={className} viewBox="0 0 200 320" fill="none" aria-hidden="true" preserveAspectRatio="none">
      <motion.path
        d="M2 318 V100 A98 98 0 0 1 198 100 V318"
        stroke={stroke}
        strokeWidth={width}
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.8, ease: ease.io, delay }}
      />
    </svg>
  )
}

/** Solid copper circle that gently breathes. */
export function CopperMoon({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return <div aria-hidden="true" className={`anim-breathe rounded-full bg-copper ${className}`} style={style} />
}

/** Thin rotating ellipse. */
export function Orbit({
  className = '',
  stroke = 'var(--color-cream)',
  opacity = 0.35,
  reverse = false,
  tilt = -18,
}: {
  className?: string
  stroke?: string
  opacity?: number
  reverse?: boolean
  tilt?: number
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`} style={{ transform: `rotate(${tilt}deg)` }}>
      <svg viewBox="0 0 400 400" className={`h-full w-full ${reverse ? 'anim-spin-rev' : 'anim-spin'}`} fill="none">
        <ellipse cx="200" cy="200" rx="196" ry="120" stroke={stroke} strokeOpacity={opacity} strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <circle cx="396" cy="200" r="4" fill={stroke} fillOpacity={Math.min(1, opacity * 2.4)} />
      </svg>
    </div>
  )
}

/** Organic morphing blob (CSS border-radius morph = cheap). */
export function Blob({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return <div aria-hidden="true" className={`anim-morph pointer-events-none ${className}`} style={style} />
}

/** Rotated outline square. */
export function RotSquare({ className = '', stroke = 'var(--color-copper)' }: { className?: string; stroke?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <div className="anim-spin-rev h-full w-full border" style={{ borderColor: stroke }} />
    </div>
  )
}

/** Wavy separator between sections. `from` colours the wave, `to` is the next section background. */
export function Wave({ fill, className = '', flip = false }: { fill: string; className?: string; flip?: boolean }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none relative -mb-px w-full overflow-hidden leading-none ${className}`} style={{ transform: flip ? 'scaleY(-1)' : undefined }}>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-[60px] w-[calc(100%+2px)] sm:h-[100px]">
        <motion.path
          fill={fill}
          initial={{ d: 'M0,120 C360,120 720,120 1080,120 C1260,120 1380,120 1440,120 L1440,120 L0,120 Z' }}
          whileInView={{ d: 'M0,70 C240,10 480,110 760,64 C1020,22 1240,96 1440,40 L1440,120 L0,120 Z' }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: ease.expo }}
        />
      </svg>
    </div>
  )
}

/** Wraps children and moves them on scroll at `speed` px per viewport. */
export function Parallax({
  children,
  speed = 60,
  className = '',
}: {
  children: ReactNode
  speed?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y: MotionValue<number> = useTransform(scrollYProgress, [0, 1], [speed, -speed])
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}

/** Small ornament: three dots used as a section mark. */
export function Dots({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex gap-1.5 ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-copper" />
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-25" />
    </span>
  )
}
