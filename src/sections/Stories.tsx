import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ClipIn, FadeIn, RevealText, SectionLabel } from '../components/Reveal'
import { ArchOutline, Orbit } from '../components/Shapes'
import { stories, type StoryCredit, type StoryIP } from '../content/stories'
import { ease } from '../lib/motion'

export function Stories() {
  return (
    <section id="stories" className="relative overflow-x-clip bg-[#101913] text-cream" aria-labelledby="stories-title">
      {/* Marquee band */}
      <div aria-hidden="true" className="overflow-hidden border-y border-cream/10 bg-copper py-4 text-cream">
        <div className="anim-marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-10">
              {['Haven', 'Chronelius', 'Flamebound', 'Original worlds', 'Comics', 'Characters', 'Chrono', 'Stories in progress'].map((w, i) => (
                <span key={i} className="flex items-center gap-10">
                  {i % 2 ? <span className="serif-i font-normal normal-case">{w}</span> : w}
                  <span className="logo-mark h-8 text-forest-deep sm:h-9" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container-x relative py-24 sm:py-32">
        <SectionLabel index="05" label="Stories — The Archive" />
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <RevealText
            id="stories-title"
            className="display text-[clamp(3rem,9.5vw,9rem)] lg:col-span-9"
            parts={['Worlds', { text: 'worth', serif: true, copper: true }, 'entering.']}
          />
          <FadeIn className="max-w-sm text-cream/70 lg:col-span-3 lg:pb-4" delay={0.2}>
            <p>Original intellectual properties from the Phantom Artz studio.</p>
          </FadeIn>
        </div>

        <div className="mt-20 space-y-32 sm:mt-28 sm:space-y-44">
          {stories.map((s, i) => (
            <Chapter key={s.id} story={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** Collaborator credit card: their logo (tinted cream), name and social handles. */
function Credit({ credit: c }: { credit: StoryCredit }) {
  return (
    <div className="mt-9 flex max-w-xl items-center gap-5 rounded-2xl border border-cream/15 bg-forest-deep/60 p-5 sm:gap-6 sm:p-6">
      {c.logo && (
        <span
          role="img"
          aria-label={`${c.name} logo`}
          className="block h-16 shrink-0 bg-cream sm:h-20"
          style={{
            aspectRatio: `${c.logo.width} / ${c.logo.height}`,
            WebkitMask: `url('${c.logo.src}') center / contain no-repeat`,
            mask: `url('${c.logo.src}') center / contain no-repeat`,
          }}
        />
      )}
      <div className="min-w-0">
        <p className="label text-[0.62rem] text-copper-light">{c.role}</p>
        <p className="mt-1 font-display text-xl font-extrabold tracking-tight sm:text-2xl">{c.name}</p>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {c.links.map((l) => (
            <li key={l.url}>
              <a
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="u-link text-cream/80 hover:text-cream"
                aria-label={`${c.name} on ${l.platform}: ${l.handle}`}
              >
                <span className="text-cream/50">{l.platform}</span> {l.handle}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Chapter({ story: s, index }: { story: StoryIP; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const coverY = useTransform(scrollYProgress, [0, 1], ['4%', '-4%'])
  const titleX = useTransform(scrollYProgress, [0, 1], index % 2 ? ['-6%', '4%'] : ['6%', '-4%'])
  const flip = index % 2 === 1

  return (
    <article ref={ref} className="relative" aria-labelledby={`story-${s.id}`}>
      {/* Giant title behind */}
      <motion.p
        aria-hidden="true"
        style={{ x: titleX, WebkitTextStroke: '1px rgb(241 235 221 / 0.14)' }}
        className="display pointer-events-none absolute -top-16 left-0 whitespace-nowrap text-[22vw] text-transparent sm:-top-24"
      >
        {s.title}
      </motion.p>

      <div className="relative grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Cover in arch */}
        <div className={`relative mx-auto w-full max-w-md lg:col-span-5 ${flip ? 'lg:order-2 lg:col-start-8' : ''}`}>
          <div aria-hidden="true" className={`absolute -top-8 h-40 w-40 rounded-full bg-copper sm:h-52 sm:w-52 ${flip ? '-left-10' : '-right-10'} anim-breathe`} />
          <Orbit className="absolute -inset-[20%] z-20" opacity={0.25} tilt={flip ? 20 : -20} reverse={flip} />
          <ClipIn
            className="relative z-10 aspect-[3/4] overflow-hidden bg-forest"
            style={{ borderRadius: '9999px 9999px 0 0' }}
            duration={1.3}
          >
            <motion.img
              src={s.cover}
              alt={`${s.title} cover art`}
              loading="lazy"
              style={{ y: coverY, scale: 1.1 }}
              className="h-full w-full object-cover object-top"
            />
          </ClipIn>
        </div>

        {/* Text */}
        <div className={`lg:col-span-6 ${flip ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7'}`}>
          <FadeIn>
            <p className="label text-copper-light">
              Chapter {String(index + 1).padStart(2, '0')} · {s.kind}
            </p>
            <h3 id={`story-${s.id}`} className="display mt-4 text-[clamp(1.8rem,4.6vw,4.6rem)] break-words">
              {s.logo ? (
                <img src={s.logo} alt={s.title} className="h-[1.5em] w-auto max-w-full" />
              ) : (
                s.title
              )}
              {s.alias && <span className="serif-i ml-3 align-middle text-[0.4em] font-normal tracking-normal text-copper-light">({s.alias})</span>}
            </h3>
            <p className="serif-i mt-5 max-w-xl text-2xl leading-snug text-cream/90 sm:text-3xl">“{s.logline}”</p>
            <div className="mt-7 max-w-xl space-y-4 leading-relaxed text-cream/75">
              {s.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {s.credit && <Credit credit={s.credit} />}
          </FadeIn>

          <dl className="mt-10 grid gap-6 sm:grid-cols-3 sm:gap-5">
            {s.notes.map((n, i) => (
              <FadeIn key={n.label} delay={0.1 + i * 0.08} className="border-t border-cream/15 pt-4">
                <dt className="label text-[0.62rem] text-cream/55">{n.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-cream/75">{n.text}</dd>
              </FadeIn>
            ))}
          </dl>
        </div>
      </div>

      {/* Issue / lead-character cards */}
      {s.features && (
        <div className="relative mt-14 grid gap-6 sm:mt-20 lg:grid-cols-2">
          {s.features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.1} className="rounded-2xl border border-cream/12 bg-forest/40 p-6 sm:p-9">
              <p className="label text-copper-light">{f.label}</p>
              <h4 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                {f.title}
                {f.subtitle && <span className="serif-i ml-3 text-[0.6em] font-normal tracking-normal text-cream/70">{f.subtitle}</span>}
              </h4>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-cream/75 sm:text-base">
                {f.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {f.facts && (
                <ul className="mt-6 space-y-2 border-t border-cream/12 pt-5 text-sm text-cream/75">
                  {f.facts.map((x) => (
                    <li key={x} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                      {x}
                    </li>
                  ))}
                </ul>
              )}
            </FadeIn>
          ))}
        </div>
      )}

      {/* Lists + creative direction */}
      <div className="relative mt-14 grid gap-x-10 gap-y-12 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
        {s.lists.map((l, i) => (
          <FadeIn key={l.label} delay={i * 0.08} className="border-t border-cream/15 pt-5">
            <h4 className="label text-[0.62rem] text-cream/55">{l.label}</h4>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-cream/80">
              {l.items.map((x, n) => (
                <li key={x} className="flex gap-3">
                  <span aria-hidden="true" className="w-5 shrink-0 font-display text-xs text-copper-light">
                    {String(n + 1).padStart(2, '0')}
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
        {s.direction && (
          <FadeIn
            delay={0.16}
            className={`border-t border-cream/15 pt-5 ${s.lists.length === 1 ? 'lg:col-span-2' : 'sm:col-span-2 lg:col-span-3'}`}
          >
            <h4 className="label text-[0.62rem] text-cream/55">Creative direction</h4>
            <p className="serif-i mt-4 max-w-4xl text-xl leading-snug text-cream/90 sm:text-2xl">{s.direction}</p>
          </FadeIn>
        )}
      </div>

      {/* Concept strip */}
      <FadeIn className="relative mt-14 sm:mt-20">
        <div className="mb-5 flex items-center justify-between">
          <p className="label text-cream/60">Concept art &amp; characters</p>
          <ArchOutline className="h-8 w-5" stroke="var(--color-copper-light)" />
        </div>
        <ul className={`grid gap-6 ${s.gallery.length > 1 ? 'sm:grid-cols-2' : ''}`}>
          {s.gallery.map((g, i) => (
            <motion.li
              key={g.src}
              className={`group overflow-hidden rounded-2xl bg-cream ${i === 0 && s.gallery.length % 2 === 1 && s.gallery.length > 1 ? 'sm:col-span-2' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: ease.expo, delay: i * 0.1 }}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                decoding="async"
                className="max-h-[80vh] w-full object-contain transition-transform duration-[1.1s] ease-[var(--ease-expo)] group-hover:scale-[1.02]"
              />
            </motion.li>
          ))}
        </ul>
      </FadeIn>
    </article>
  )
}
