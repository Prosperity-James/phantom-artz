import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useCallback, useRef, useState, type MouseEvent } from 'react'
import { navItems, site } from '../content/site'
import { useActiveSection, useFocusTrap, useLightUnderHeader, useLockBody } from '../hooks'
import { ease } from '../lib/motion'
import { InstagramIcon } from './InstagramIcon'

const ids = [...navItems.map((n) => n.id), 'contact'] as const

export function Nav({ ready }: { ready: boolean }) {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()
  const menuRef = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])

  // Mobile menu links. Phones can drop a hash jump made while the page is
  // scroll-locked, and a long smooth scroll misses when images load on the way.
  // So: jump instantly while the menu still covers the screen, close the menu
  // to reveal the section, then re-align once late content has settled.
  const go = useCallback((e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id)
    if (!el) return // fall back to the plain #link
    e.preventDefault()
    const root = document.documentElement
    // Release the scroll lock *before* moving: some browsers (Brave, older
    // Android WebViews) cancel a scroll that is running when overflow changes.
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
    const offBy = () => el.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)
    const jump = () => {
      if (Math.abs(offBy()) <= 8) return
      const y = window.scrollY + offBy()
      root.style.scrollBehavior = 'auto' // the CSS default is smooth; jumps must be instant
      window.scrollTo(0, y)
      if (Math.abs(offBy()) > 8) root.scrollTop = y // some engines scroll <html> directly
      if (Math.abs(offBy()) > 8) document.body.scrollTop = y // …and a few scroll <body>
      root.style.scrollBehavior = ''
    }
    jump()
    history.replaceState(null, '', `#${id}`)
    setOpen(false)
    // Re-align after the menu has gone and late images have shifted the layout.
    window.setTimeout(jump, 150)
    window.setTimeout(jump, 900)
  }, [])
  // Dark ink over cream sections; cream over green ones (and over the open copper menu).
  const onLight = useLightUnderHeader() && !open

  useLockBody(open)
  useFocusTrap(menuRef, open, close)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    // Hide-on-scroll is for wide screens only: on phones the header holds the menu
    // button, and hiding it after a menu jump left people with no way to navigate.
    const wide = window.matchMedia('(min-width: 768px)').matches
    setHidden(wide && y > 600 && y > prev && !open)
  })

  return (
    <>
      <motion.header
        /* Above the mobile menu (z-65) so the close button stays tappable while it is open. */
        className="fixed inset-x-0 top-0 z-[70]"
        initial={{ y: -100, opacity: 0 }}
        animate={ready ? { y: hidden ? -100 : 0, opacity: 1 } : undefined}
        transition={{ duration: 0.7, ease: ease.expo, delay: ready && !scrolled ? 0.5 : 0 }}
      >
        <div
          className={`container-x flex items-center justify-between transition-all duration-500 ${
            scrolled ? 'py-3' : 'py-5 sm:py-7'
          }`}
        >
          <a
            href="#top"
            className={`group relative z-[70] flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight transition-colors duration-300 ${
              onLight ? 'text-forest' : 'text-cream'
            }`}
            aria-label={`${site.name} — back to top`}
          >
            <LogoMark />
            <span>
              {site.wordmark}
              <span className={`transition-colors duration-300 ${onLight ? 'text-copper-ink' : 'text-copper-light'}`}>.</span>
            </span>
          </a>

          {/* Desktop links */}
          <nav
            aria-label="Main"
            className={`hidden items-center rounded-full border border-cream/10 px-2 py-1.5 backdrop-blur-md transition-colors duration-500 md:flex ${
              scrolled ? 'bg-forest-deep/80' : 'bg-forest-deep/30'
            }`}
          >
            <ul className="flex items-center">
              {navItems.map((n) => (
                <li key={n.id} className="relative">
                  <a
                    href={`#${n.id}`}
                    aria-current={active === n.id ? 'true' : undefined}
                    className={`label relative z-10 block px-4 py-2 transition-colors duration-300 ${
                      active === n.id ? 'text-forest' : 'text-cream/75 hover:text-cream'
                    }`}
                  >
                    {n.label}
                  </a>
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-cream"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className={`group hidden items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 md:inline-flex ${
                active === 'contact'
                  ? 'border-copper bg-copper text-cream'
                  : onLight
                    ? 'border-forest/30 text-forest hover:border-copper hover:bg-copper hover:text-cream'
                    : 'border-cream/30 text-cream hover:border-copper hover:bg-copper'
              }`}
            >
              Contact
              <span className="h-1.5 w-1.5 rounded-full bg-copper-light transition-colors group-hover:bg-cream" />
            </a>

            {/* Mobile toggle */}
            <button
              type="button"
              className={`relative z-[70] grid h-12 w-12 place-items-center rounded-full transition-colors duration-300 md:hidden ${
                onLight ? 'bg-forest text-cream' : 'bg-cream text-forest'
              }`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3 w-5">
                <motion.span
                  className="absolute left-0 top-0 h-[2px] w-5 rounded bg-current"
                  animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.35, ease: ease.expo }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 h-[2px] w-5 rounded bg-current"
                  animate={open ? { rotate: -45, y: -5, width: 20 } : { rotate: 0, y: 0, width: 13 }}
                  transition={{ duration: 0.35, ease: ease.expo }}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu: copper circle expands from the toggle */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[65] flex flex-col overflow-y-auto bg-copper text-cream md:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.75, ease: ease.io }}
          >
            {/* Motif inside the menu */}
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-forest/25" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-10 right-10 h-56 w-36 border border-cream/30" style={{ borderRadius: '9999px 9999px 0 0' }} />

            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center pb-10 pt-28">
              <ul className="space-y-1">
                {[...navItems, { id: 'contact', label: 'Contact' }].map((n, i) => (
                  <li key={n.id} className="overflow-hidden">
                    <motion.a
                      href={`#${n.id}`}
                      onClick={(e) => go(e, n.id)}
                      className="group flex items-baseline gap-4 py-1"
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '100%', transition: { duration: 0.3 } }}
                      transition={{ duration: 0.7, ease: ease.expo, delay: 0.2 + i * 0.06 }}
                    >
                      <span className="font-display text-xs font-bold text-forest">0{i + 1}</span>
                      <span className="display text-[min(11vw,4.5rem)] leading-[0.95] tracking-tight transition-transform duration-300 group-active:translate-x-2">
                        {n.label}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <motion.div
                className="mt-12 flex items-center justify-between border-t border-cream/25 pt-6 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.6 }}
              >
                <a href={site.instagram.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-semibold">
                  <InstagramIcon className="h-4 w-4" /> {site.instagram.handle}
                </a>
                <span className="serif-i text-lg">{site.tagline}</span>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/**
 * The PA stamp. Drawn from a transparent mask, so it takes the current text
 * colour — set any theme colour with a text-* class.
 */
export function LogoMark({ className = 'h-9' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`logo-mark shrink-0 transition-colors duration-300 group-hover:text-copper ${className}`}
    />
  )
}
