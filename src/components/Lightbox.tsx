import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Artwork } from '../content/art'
import { videos } from '../content/videos'
import { useFocusTrap, useLockBody } from '../hooks'
import { ease } from '../lib/motion'

interface Props {
  items: Artwork[]
  index: number | null
  onClose: () => void
  onChange: (i: number) => void
}

export function Lightbox({ items, index, onClose, onChange }: Props) {
  const open = index !== null && index >= 0 && index < items.length
  const ref = useRef<HTMLDivElement>(null)
  const [dir, setDir] = useState(1)

  useLockBody(open)
  useFocusTrap(ref, open, onClose)

  const go = useCallback(
    (d: number) => {
      if (index === null) return
      setDir(d)
      onChange((index + d + items.length) % items.length)
    },
    [index, items.length, onChange],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, go])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70) go(1)
    else if (info.offset.x > 70) go(-1)
  }

  const art = open ? items[index] : null

  return (
    <AnimatePresence>
      {art && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={`${art.title} — artwork viewer`}
          className="fixed inset-0 z-[80] flex flex-col bg-forest-deep text-cream lg:flex-row"
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ clipPath: 'circle(150% at 50% 50%)' }}
          exit={{ clipPath: 'circle(0% at 50% 50%)' }}
          transition={{ duration: 0.7, ease: ease.io }}
        >
          {/* Image stage */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-4 pt-20 sm:p-10 sm:pt-20">
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-copper/15" />
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <motion.img
                key={art.id}
                src={art.src}
                alt={art.placeholder ? `Placeholder plate for ${art.title}` : art.title}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ x: d * 80, opacity: 0 }),
                  center: { x: 0, opacity: 1 },
                  exit: (d: number) => ({ x: d * -80, opacity: 0 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: ease.expo }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                className="relative max-h-full max-w-full cursor-grab touch-pan-y rounded-lg object-contain shadow-2xl active:cursor-grabbing"
                draggable={false}
              />
            </AnimatePresence>
          </div>

          {/* Info panel */}
          <aside className="relative shrink-0 border-t border-cream/10 bg-forest p-6 sm:p-8 lg:flex lg:w-[24rem] lg:flex-col lg:border-l lg:border-t-0 lg:p-10 lg:pt-28">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={art.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: ease.expo }}
              >
                <p className="label text-copper-light">{art.category}</p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">{art.title}</h3>
                <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-cream/50">Date</dt>
                    <dd>{art.year ?? '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-cream/50">Medium</dt>
                    <dd>{art.medium ?? '—'}</dd>
                  </div>
                </dl>
                <p className="mt-5 text-sm leading-relaxed text-cream/75">{art.description}</p>
                {videos
                  .filter((v) => v.relatedArt === art.id)
                  .map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        onClose()
                        // Let the viewer close and unlock scroll before jumping to the video.
                        window.setTimeout(() => window.dispatchEvent(new CustomEvent('show-video', { detail: v.id })), 350)
                      }}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-copper px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-copper-light hover:text-forest"
                    >
                      ▶ Watch {v.category === 'Art process edit' ? 'the making-of video' : v.title}
                    </button>
                  ))}
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 flex items-center justify-between lg:mt-auto">
              <span className="font-display text-sm text-cream/60" aria-live="polite">
                {String((index ?? 0) + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <div className="flex gap-2">
                <IconBtn label="Previous artwork" onClick={() => go(-1)}>
                  <ChevronLeft size={20} />
                </IconBtn>
                <IconBtn label="Next artwork" onClick={() => go(1)}>
                  <ChevronRight size={20} />
                </IconBtn>
              </div>
            </div>
          </aside>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="absolute right-4 top-4 z-10 grid h-12 w-12 place-items-center rounded-full bg-cream text-forest transition-transform duration-300 hover:rotate-90 hover:bg-copper hover:text-cream sm:right-6 sm:top-6"
          >
            <X size={20} />
          </button>
          <p className="label absolute left-8 top-7 hidden text-cream/50 sm:block">Esc to close · ← → to browse</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-12 w-12 place-items-center rounded-full border border-cream/25 transition-all duration-300 hover:border-copper hover:bg-copper active:scale-95"
    >
      {children}
    </button>
  )
}
