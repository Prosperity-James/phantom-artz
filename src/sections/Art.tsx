import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Lightbox } from '../components/Lightbox'
import { ClipIn, FadeIn, RevealText, SectionLabel } from '../components/Reveal'
import { ArchOutline, Orbit } from '../components/Shapes'
import { artCategories, artworks, inCategory, type Artwork } from '../content/art'
import { ease } from '../lib/motion'

type Filter = 'All' | (typeof artCategories)[number]
const filters: Filter[] = ['All', ...artCategories]

function useColumns() {
  const get = () => (typeof window === 'undefined' ? 3 : window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1)
  const [n, setN] = useState(get)
  useEffect(() => {
    const on = () => setN(get())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return n
}

/** Distribute items into columns, always adding to the shortest one. */
function masonry(items: Artwork[], cols: number) {
  const out: Artwork[][] = Array.from({ length: cols }, () => [])
  const h = new Array(cols).fill(0)
  items.forEach((it) => {
    const i = h.indexOf(Math.min(...h))
    out[i].push(it)
    h[i] += it.height / it.width
  })
  return out
}

export function Art() {
  const [filter, setFilter] = useState<Filter>('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const cols = useColumns()

  const list = useMemo(() => (filter === 'All' ? artworks : artworks.filter((a) => inCategory(a, filter))), [filter])
  const columns = useMemo(() => masonry(list, cols), [list, cols])

  // A video (e.g. a process edit) can ask to open its finished artwork:
  // window.dispatchEvent(new CustomEvent('show-art', { detail: 'artwork-id' }))
  useEffect(() => {
    const onShow = (e: Event) => {
      const i = artworks.findIndex((a) => a.id === (e as CustomEvent<string>).detail)
      if (i < 0) return
      setFilter('All')
      setOpenIndex(i)
    }
    window.addEventListener('show-art', onShow)
    return () => window.removeEventListener('show-art', onShow)
  }, [])

  return (
    <section id="art" data-tone="light" className="relative overflow-x-clip bg-cream pb-28 pt-24 text-forest sm:pb-36 sm:pt-32" aria-labelledby="art-title">
      {/* Brand texture, fading out behind the heading */}
      <div
        aria-hidden="true"
        className="stamp-texture stamp-fade bottom-auto h-[34rem] text-forest"
        style={{ ['--stamp-opacity' as string]: 0.07 }}
      />
      {/* Motif: arch + moon at the right edge */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-16 hidden h-[30rem] w-72 md:block">
        <div className="absolute right-20 top-0 h-52 w-52 rounded-full bg-copper/90 anim-breathe" />
        <ArchOutline className="absolute inset-0 h-full w-full" stroke="var(--color-forest)" />
      </div>
      <Orbit className="pointer-events-none absolute -left-40 top-[40%] hidden h-[28rem] w-[28rem] lg:block" stroke="var(--color-forest)" opacity={0.18} reverse />

      <div className="container-x relative">
        <SectionLabel index="01" label="Art — The Visual Gallery" className="text-forest" />

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <RevealText
            id="art-title"
            className="display text-[clamp(3rem,10vw,9.5rem)] lg:col-span-8"
            parts={['An', { text: 'exhibition', serif: true }, 'of works.']}
          />
          <FadeIn className="max-w-sm text-forest/75 lg:col-span-4 lg:pb-4" delay={0.2}>
            <p>
              Illustration, portraiture, character design, comics and experiments. Select a piece to view it full screen.
            </p>
          </FadeIn>
        </div>

        {/* Filters */}
        <FadeIn className="mt-12" delay={0.1}>
          <div role="tablist" aria-label="Filter artwork by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            <LayoutGroup id="art-filters">
              {filters.map((f) => {
                const active = f === filter
                const count = f === 'All' ? artworks.length : artworks.filter((a) => inCategory(a, f)).length
                return (
                  <button
                    key={f}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f)}
                    className={`relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                      active ? 'border-forest text-cream' : 'border-forest/20 text-forest hover:border-forest/60'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 rounded-full bg-forest"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">
                      {f}
                      <sup className={`ml-1 text-[0.65rem] ${active ? 'text-copper-light' : 'text-copper-ink'}`}>{count}</sup>
                    </span>
                  </button>
                )
              })}
            </LayoutGroup>
          </div>
        </FadeIn>

        {/* Masonry */}
        <div className="mt-10 flex gap-5 sm:gap-6" role="tabpanel" aria-live="polite">
          {columns.map((col, ci) => (
            <div key={ci} className="flex min-w-0 flex-1 flex-col gap-5 sm:gap-6">
              <AnimatePresence mode="popLayout">
                {col.map((art) => (
                  <ArtCard key={art.id} art={art} onOpen={() => setOpenIndex(list.indexOf(art))} />
                ))}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {artworks.some((a) => a.placeholder) && (
          <FadeIn className="mt-14 flex items-center gap-3 text-sm text-forest/70">
            <span className="h-2 w-2 rounded-full bg-copper" />
            Pieces marked “Placeholder” are layout plates, not finished work.
          </FadeIn>
        )}
      </div>

      <Lightbox items={list} index={openIndex} onClose={() => setOpenIndex(null)} onChange={setOpenIndex} />
    </section>
  )
}

function ArtCard({ art, onOpen }: { art: Artwork; onOpen: () => void }) {
  return (
    <motion.button
      layout
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
      transition={{ duration: 0.8, ease: ease.expo }}
      className="group relative block w-full overflow-hidden rounded-[1.25rem] bg-forest/5 text-left"
      aria-label={`View ${art.title} — ${art.category}`}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: `${art.width} / ${art.height}` }}>
        <ClipIn className="h-full w-full" amount={0.05}>
        <img
          src={art.thumb ?? art.src}
          alt=""
          loading="lazy"
          decoding="async"
          width={art.width}
          height={art.height}
          className="h-full w-full object-cover transition-transform duration-[1.1s] ease-[var(--ease-expo)] group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
        />
        </ClipIn>
        {/* Copper arch rises on hover */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 h-[70%] w-[52%] -translate-x-1/2 translate-y-full bg-copper/85 mix-blend-multiply transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
          style={{ borderRadius: '9999px 9999px 0 0' }}
        />
        <span
          aria-hidden="true"
          className="absolute right-4 top-4 grid h-11 w-11 scale-0 place-items-center rounded-full bg-cream text-forest transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-100 group-focus-visible:scale-100"
        >
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="flex items-baseline justify-between gap-3 px-1 py-4">
        <span className="font-display text-base font-bold tracking-tight transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1.5">
          {art.title}
        </span>
        <span className="label shrink-0 text-[0.6rem] text-copper-ink">{art.category}</span>
      </div>
    </motion.button>
  )
}
