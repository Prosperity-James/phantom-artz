import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { site } from '../content/site'
import { ease } from '../lib/motion'

/**
 * Short intro (~1.7s), shown once per session. Skippable by click or key.
 * Calls onDone when the hero should start animating.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem('pa-intro')
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!show || reduce) {
      setShow(false)
      onDone()
      return
    }
    const finish = () => {
      setShow(false)
      onDone()
    }
    const timer = window.setTimeout(finish, 1700)
    window.addEventListener('keydown', finish, { once: true })
    try {
      sessionStorage.setItem('pa-intro', '1')
    } catch {
      /* storage unavailable */
    }
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', finish)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const letters = site.wordmark.split('')

  return (
    <AnimatePresence>
      {show && !reduce && (
        <motion.div
          key="intro"
          role="presentation"
          onClick={() => {
            setShow(false)
            onDone()
          }}
          className="fixed inset-0 z-[100] grid cursor-pointer place-items-center overflow-hidden bg-forest-deep"
          exit={{ clipPath: 'inset(0 0 100% 0 round 0 0 50% 50%)' }}
          initial={{ clipPath: 'inset(0 0 0% 0 round 0 0 0% 0%)' }}
          transition={{ duration: 0.9, ease: ease.io }}
        >
          {/* Copper moon sweeping across */}
          <motion.div
            aria-hidden="true"
            className="absolute top-1/2 h-[46vmin] w-[46vmin] -translate-y-1/2 rounded-full bg-copper"
            initial={{ x: '-70vw' }}
            animate={{ x: '28vw' }}
            transition={{ duration: 1.6, ease: ease.expo }}
          />
          <div className="relative flex flex-col items-center">
            <motion.span
              aria-hidden="true"
              className="logo-mark mb-[3vmin] h-[16vmin] text-cream"
              initial={{ opacity: 0, scale: 1.25, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, ease: ease.expo }}
            />
            <div className="display flex overflow-hidden text-[18vw] text-cream sm:text-[14vw]" aria-hidden="true">
              {letters.map((l, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  className="inline-block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: ease.expo, delay: 0.08 + i * 0.05 }}
                >
                  {l}
                </motion.span>
              ))}
            </div>
            <div className="mt-6 h-px w-40 overflow-hidden bg-cream/15">
              <motion.div
                className="h-full origin-left bg-copper-light"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, ease: ease.io, delay: 0.15 }}
              />
            </div>
            <motion.p
              className="label mt-4 text-cream/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {site.tagline}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
