import type { Transition, Variants } from 'motion/react'

/** Motion tokens — keep every animation on these. */
export const ease = {
  expo: [0.16, 1, 0.3, 1] as const,
  io: [0.65, 0, 0.35, 1] as const,
}

export const dur = { micro: 0.25, reveal: 0.85, wipe: 1.1 }

export const t = (d = dur.reveal, delay = 0): Transition => ({ duration: d, ease: ease.expo, delay })

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: t() },
}

export const stagger = (s = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: s, delayChildren: delay } },
})

export const inView = { once: true, amount: 0.2 } as const
