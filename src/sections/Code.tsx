import { motion, useScroll, useTransform } from 'motion/react'
import { Code2, ExternalLink } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { ClipIn, FadeIn, RevealText, SectionLabel } from '../components/Reveal'
import { RotSquare } from '../components/Shapes'
import { projects, type Project } from '../content/projects'

export function Code() {
  return (
    <section id="code" className="relative overflow-x-clip bg-forest py-24 text-cream sm:py-32" aria-labelledby="code-title">
      {/* Faint grid = lab paper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-cream) 1px, transparent 1px), linear-gradient(90deg, var(--color-cream) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <RotSquare className="absolute right-[6%] top-24 hidden h-28 w-28 md:block" />

      <div className="container-x relative">
        <SectionLabel index="04" label="Code — The Digital Lab" />
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <RevealText
            id="code-title"
            className="display text-[clamp(3rem,9.5vw,9rem)] lg:col-span-8"
            parts={['Built', { text: 'with', serif: true, copper: true }, 'intent.']}
          />
          <FadeIn className="max-w-sm text-cream/75 lg:col-span-4 lg:pb-4" delay={0.2}>
            <p>Websites and interfaces where design and engineering are the same conversation.</p>
          </FadeIn>
        </div>

        <ol className="mt-16 space-y-24 sm:mt-24 sm:space-y-36">
          {projects.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} />
          ))}
        </ol>
      </div>
    </section>
  )
}

function ProjectRow({ project: p, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])
  const numY = useTransform(scrollYProgress, [0, 1], [-40, 40])
  const flip = index % 2 === 1

  return (
    <li ref={ref} className="group/row relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Preview */}
      <motion.div style={{ y }} className={`relative lg:col-span-7 ${flip ? 'lg:order-2 lg:col-start-6' : ''}`}>
        <div
          aria-hidden="true"
          className={`absolute -bottom-6 h-2/3 w-1/2 rounded-full bg-copper ${flip ? '-left-6' : '-right-6'} transition-transform duration-700 ease-[var(--ease-expo)] group-hover/row:scale-105`}
          style={{ borderRadius: '9999px 9999px 0 0' }}
        />
        <ClipIn
          className="relative"
          innerClassName="overflow-hidden rounded-2xl border border-cream/15 bg-forest-deep shadow-2xl"
          from="inset(0% 0% 100% 0% round 16px)"
          to="inset(0% 0% 0% 0% round 16px)"
        >
          {/* Browser chrome */}
          <div className="flex items-center gap-2 border-b border-cream/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-copper" />
            <span className="h-2.5 w-2.5 rounded-full bg-cream/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-cream/15" />
            <span className="ml-3 truncate rounded-full bg-cream/5 px-3 py-1 text-[0.7rem] text-cream/50">
              {p.liveUrl ? p.liveUrl.replace(/^https?:\/\//, '') : 'preview'}
            </span>
          </div>
          <div className="aspect-[2/1] overflow-hidden">
            <img
              src={p.image}
              alt={p.placeholder ? `Placeholder screenshot for ${p.title}` : `Screenshot of ${p.title}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover/row:scale-[1.04]"
            />
          </div>
        </ClipIn>
      </motion.div>

      {/* Copy */}
      <div className={`relative lg:col-span-5 ${flip ? 'lg:order-1 lg:col-start-1' : ''}`}>
        <motion.span
          aria-hidden="true"
          style={{ y: numY, WebkitTextStroke: '1px rgb(241 235 221 / 0.35)' }}
          className="display pointer-events-none absolute -top-16 right-0 text-[8rem] text-transparent sm:text-[10rem]"
        >
          {String(index + 1).padStart(2, '0')}
        </motion.span>
        <FadeIn>
          <p className="label text-copper-light">{p.role}</p>
          <h3 className="mt-3 font-display text-4xl font-bold tracking-tight transition-transform duration-500 ease-[var(--ease-expo)] group-hover/row:translate-x-2 sm:text-5xl">
            {p.title}
          </h3>
          <p className="mt-5 max-w-md leading-relaxed text-cream/75">{p.summary}</p>
          {p.features && (
            <ul className="mt-5 max-w-md space-y-2 text-sm leading-relaxed text-cream/75">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  {f}
                </li>
              ))}
            </ul>
          )}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full border border-cream/20 px-3 py-1 text-xs font-semibold text-cream/80">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ProjectLink href={p.liveUrl} label="Live site" icon={<ExternalLink size={15} />} primary />
            <ProjectLink href={p.sourceUrl} label="Source" icon={<Code2 size={15} />} />
          </div>
        </FadeIn>
      </div>

      {/* More screens */}
      {p.gallery && (
        <div className="relative grid grid-cols-2 gap-4 lg:order-3 lg:col-span-12 lg:grid-cols-4 lg:gap-5">
          {p.gallery.map((g, i) => (
            <FadeIn key={g.src} delay={i * 0.08}>
              <figure>
                <a
                  href={g.src}
                  target="_blank"
                  rel="noreferrer"
                  className="group/shot block overflow-hidden rounded-xl border border-cream/15 bg-forest-deep"
                  aria-label={`Open the ${g.caption} screenshot of ${p.title} at full size`}
                >
                  <img
                    src={g.src}
                    alt={`${p.title}: ${g.caption} screen`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[2/1] w-full object-cover object-left-top transition-transform duration-700 ease-[var(--ease-expo)] group-hover/shot:scale-[1.04]"
                  />
                </a>
                <figcaption className="label mt-3 text-[0.62rem] text-cream/60">{g.caption}</figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      )}
    </li>
  )
}

function ProjectLink({ href, label, icon, primary }: { href?: string; label: string; icon: ReactNode; primary?: boolean }) {
  const cls = `inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300`
  if (!href)
    return (
      <span className={`${cls} cursor-not-allowed border border-dashed border-cream/25 text-cream/45`} aria-disabled="true">
        {icon} {label} — coming soon
      </span>
    )
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${cls} ${primary ? 'bg-cream text-forest hover:bg-copper hover:text-cream' : 'border border-cream/30 hover:border-copper-light hover:text-copper-light'} hover:-translate-y-0.5`}
    >
      {icon} {label}
    </a>
  )
}
