import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef, type MouseEvent } from 'react'
import { LinkButton } from '../components/Button'
import { RevealText } from '../components/Reveal'
import { Blob, Orbit, RotSquare } from '../components/Shapes'
import { site } from '../content/site'
import { useFinePointer } from '../hooks'
import { ease } from '../lib/motion'

const disciplines = ['Art', 'Music', 'Code', 'Stories']

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const fine = useFinePointer()

  // Pointer drift (desktop only)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const moonX = useTransform(sx, (v) => v * 22)
  const moonY = useTransform(sy, (v) => v * 22)
  const orbitX = useTransform(sx, (v) => v * -14)
  const orbitY = useTransform(sy, (v) => v * -14)
  const portraitX = useTransform(sx, (v) => v * 6)

  const onMove = (e: MouseEvent) => {
    if (!fine || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  // Scroll-linked
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const wordY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const show = ready ? 'show' : 'hidden'

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="relative isolate min-h-[100svh] overflow-hidden bg-forest pb-16 pt-28 sm:pt-32 lg:pb-[12.5vw]"
      aria-labelledby="hero-title"
    >
      {/* Background layers */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_70%_40%,rgb(182_106_69/0.16),transparent_70%)]" />
        <Blob className="absolute -left-[18vw] top-[38%] h-[46vw] w-[46vw] bg-forest-soft opacity-70" />
        <div className="stamp-xl -bottom-[9vw] left-[3vw] h-[52vw] -rotate-12 text-cream lg:h-[34vw]" />
        <div className="absolute inset-y-0 left-[8%] w-px bg-cream/[0.06]" />
        <div className="absolute inset-y-0 right-[8%] w-px bg-cream/[0.06]" />
      </div>

      <div className="container-x relative grid grid-cols-1 items-start gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        {/* ── Copy ───────────────────────────── */}
        <div className="order-2 lg:order-1 lg:col-span-5 lg:pt-16 xl:pt-20">
          <motion.div
            className="flex flex-wrap items-center gap-x-3 gap-y-2"
            initial="hidden"
            animate={show}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } } }}
          >
            {disciplines.map((d, i) => (
              <motion.span
                key={d}
                variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: ease.expo } } }}
                className="label flex items-center gap-3 text-cream/70"
              >
                {d}
                {i < disciplines.length - 1 && <span className="h-1 w-1 rounded-full bg-copper" />}
              </motion.span>
            ))}
          </motion.div>

          <RevealText
            as="p"
            animate={ready}
            delay={0.45}
            className="mt-6 max-w-[15ch] font-display text-[clamp(2.1rem,4.4vw,3.9rem)] font-bold leading-[1] tracking-[-0.04em] text-cream"
            parts={[{ text: 'One mind.', br: true }, { text: 'Multiple expressions.', serif: true, copper: true, br: true }, 'Endless possibilities.']}
          />

          <motion.p
            className="mt-7 max-w-md text-base leading-relaxed text-cream/80 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease: ease.expo, delay: 0.9 }}
          >
            {site.intro}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-5"
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease: ease.expo, delay: 1.05 }}
          >
            <LinkButton href="#art" variant="copper">
              Explore the work
            </LinkButton>
            <a href="#sound" className="u-link text-sm font-semibold text-cream/85 hover:text-cream">
              or listen first
            </a>
          </motion.div>
        </div>

        {/* ── Portrait composition ───────────── */}
        <div className="relative z-10 order-1 mx-auto w-[min(78vw,26rem)] lg:order-2 lg:col-span-6 lg:col-start-7 lg:mx-0 lg:-mb-[8vw] lg:ml-auto lg:mr-[4%] lg:w-[min(33vw,31rem)]">
          {/* Copper moon */}
          <motion.div
            aria-hidden="true"
            className="absolute -left-[22%] top-[4%] h-[62%] w-[62%] lg:-left-[30%]"
            style={{ x: moonX, y: moonY }}
          >
            <motion.div
              className="anim-breathe h-full w-full rounded-full bg-copper"
              initial={{ scale: 0 }}
              animate={ready ? { scale: 1 } : undefined}
              transition={{ duration: 1.3, ease: ease.expo, delay: 0.15 }}
            />
          </motion.div>

          {/* Orbit */}
          <motion.div aria-hidden="true" className="absolute -inset-[18%] z-20" style={{ x: orbitX, y: orbitY }}>
            <motion.div
              className="h-full w-full"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={ready ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 1.6, ease: ease.expo, delay: 0.4 }}
            >
              <Orbit className="h-full w-full" opacity={0.4} tilt={-24} />
            </motion.div>
          </motion.div>

          <RotSquare className="absolute -right-[6%] bottom-[18%] z-20 h-16 w-16 sm:h-20 sm:w-20" stroke="var(--color-copper-light)" />

          {/* Arch portrait */}
          <motion.div
            className="relative z-10 aspect-[4/5] w-full overflow-hidden bg-forest-deep"
            style={{ borderRadius: '9999px 9999px 0 0', x: portraitX }}
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={ready ? { clipPath: 'inset(0% 0 0 0)' } : undefined}
            transition={{ duration: 1.3, ease: ease.io, delay: 0.1 }}
          >
            <motion.picture className="block h-full w-full" style={{ scale: portraitScale, y: portraitY }}>
              <source
                type="image/webp"
                srcSet={site.portrait.srcSet.map((s) => `${s.src} ${s.width}w`).join(', ')}
                sizes="(min-width: 1024px) 38vw, 80vw"
              />
              <img
                src={site.portrait.fallback}
                alt={site.portrait.alt}
                width={site.portrait.width}
                height={site.portrait.height}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-[50%_30%]"
              />
            </motion.picture>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest/70 to-transparent" />
          </motion.div>

          {/* Caption tag */}
          <motion.div
            className="absolute -bottom-5 right-4 z-30 rotate-[-4deg] rounded-full bg-cream px-4 py-2 text-forest shadow-lg sm:right-0"
            initial={{ opacity: 0, y: 20, rotate: 6 }}
            animate={ready ? { opacity: 1, y: 0, rotate: -4 } : undefined}
            transition={{ duration: 0.9, ease: ease.expo, delay: 1.2 }}
          >
            <span className="serif-i text-lg">{site.tagline}</span>
          </motion.div>
        </div>
      </div>

      {/* ── Oversized wordmark ───────────────── */}
      <motion.div
        className="pointer-events-none relative z-0 mt-12 select-none lg:absolute lg:inset-x-0 lg:bottom-[0.6vw] lg:mt-0"
        style={{ y: wordY, opacity: fade }}
      >
        <h1
          id="hero-title"
          className="display container-x overflow-hidden text-[18.5vw] leading-[0.84] text-cream lg:max-w-none lg:whitespace-nowrap lg:px-[3vw] lg:text-[10.35vw]"
          aria-label={`${site.wordmark} — ${site.name}`}
        >
          {[site.wordmark.slice(0, Math.ceil(site.wordmark.length / 2)), `${site.wordmark.slice(Math.ceil(site.wordmark.length / 2))}.`].map(
            (line, li) => (
              <span key={li} aria-hidden="true" className="block overflow-hidden lg:inline-block">
                {line.split('').map((ch, i) => (
                  <motion.span
                    key={i}
                    className={`inline-block ${ch === '.' ? 'text-copper' : ''}`}
                    initial={{ y: '100%' }}
                    animate={ready ? { y: '0%' } : undefined}
                    transition={{ duration: 1, ease: ease.expo, delay: 0.05 + (li * 4 + i) * 0.045 }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            ),
          )}
        </h1>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#art"
        aria-label="Scroll to the art gallery"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/70 lg:flex"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.5 }}
      >
        <span className="h-10 w-px overflow-hidden bg-cream/20">
          <span className="anim-float block h-4 w-px bg-copper-light" />
        </span>
      </motion.a>
    </section>
  )
}
