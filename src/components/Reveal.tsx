import { motion, type Variants } from 'motion/react'
import { Fragment, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { ease, inView } from '../lib/motion'

// Cache motion components so they are not recreated on every render.
const cache = new Map<ElementType, ElementType>()
function m(tag: ElementType) {
  if (!cache.has(tag)) cache.set(tag, motion.create(tag as 'div'))
  return cache.get(tag) as typeof motion.div
}

/**
 * Mask reveal: each word slides up from behind a clip.
 * Use `<em>` inside `parts` via { text, serif: true } to set a word in Instrument Serif.
 */
type Part = string | { text: string; serif?: boolean; copper?: boolean; br?: boolean }

export function RevealText({
  parts,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.07,
  animate,
  id,
}: {
  id?: string
  parts: Part[]
  as?: ElementType
  className?: string
  delay?: number
  stagger?: number
  /** Force animation state (used by the hero after the intro). */
  animate?: boolean
}) {
  const words: { w: string; serif?: boolean; copper?: boolean; br?: boolean }[] = []
  parts.forEach((p) => {
    const obj = typeof p === 'string' ? { text: p } : p
    const ws = obj.text.split(' ').filter(Boolean)
    ws.forEach((w, i) => words.push({ w, serif: obj.serif, copper: obj.copper, br: obj.br && i === ws.length - 1 }))
  })

  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }
  const word: Variants = {
    hidden: { y: '110%' },
    show: { y: '0%', transition: { duration: 0.9, ease: ease.expo } },
  }

  const MotionTag = m(Tag)
  const label = words.map((w) => w.w).join(' ')
  const controlled = animate !== undefined

  return (
    <MotionTag
      id={id}
      className={className}
      aria-label={label}
      variants={container}
      initial="hidden"
      {...(controlled ? { animate: animate ? 'show' : 'hidden' } : { whileInView: 'show', viewport: inView })}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
        <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom -mb-[0.08em]">
          <motion.span
            variants={word}
            className={`inline-block ${w.serif ? 'serif-i' : ''} ${w.copper ? 'text-copper-light' : ''}`}
          >
            {w.w}
            {i < words.length - 1 && !w.br ? '\u00A0' : ''}
          </motion.span>
        </span>
        {w.br && <br />}
        </Fragment>
      ))}
    </MotionTag>
  )
}

/** Simple fade-and-rise wrapper. */
export function FadeIn({
  children,
  className = '',
  delay = 0,
  y = 32,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: ElementType
}) {
  const MotionTag = m(Tag)
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.85, ease: ease.expo, delay }}
    >
      {children}
    </MotionTag>
  )
}

/** Section eyebrow: 02 — LABEL */
export function SectionLabel({ index, label, className = '' }: { index: string; label: string; className?: string }) {
  return (
    <FadeIn className={`flex items-center gap-4 ${className}`} y={12}>
      <span className="font-display text-sm font-bold text-copper-light">{index}</span>
      <motion.span
        className="h-px w-12 origin-left bg-current opacity-40"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={inView}
        transition={{ duration: 1, ease: ease.expo, delay: 0.2 }}
      />
      <span className="label opacity-80">{label}</span>
    </FadeIn>
  )
}

/**
 * Clip-path reveal. The outer element is observed (unclipped), the inner one is clipped —
 * IntersectionObserver ignores fully clipped targets, so observing the clipped node never fires.
 */
export function ClipIn({
  children,
  className = '',
  innerClassName = 'h-full w-full',
  style,
  from = 'inset(100% 0% 0% 0%)',
  to = 'inset(0% 0% 0% 0%)',
  duration = 1.2,
  delay = 0,
  amount = 0.2,
}: {
  children: ReactNode
  className?: string
  innerClassName?: string
  style?: CSSProperties
  from?: string
  to?: string
  duration?: number
  delay?: number
  amount?: number
}) {
  return (
    <motion.div className={className} style={style} initial="hidden" whileInView="show" viewport={{ once: true, amount }}>
      <motion.div
        className={innerClassName}
        variants={{ hidden: { clipPath: from }, show: { clipPath: to, transition: { duration, ease: ease.io, delay } } }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
