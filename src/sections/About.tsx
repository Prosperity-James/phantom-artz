import { motion } from 'motion/react'
import { ClipIn, FadeIn, RevealText, SectionLabel } from '../components/Reveal'
import { ArchOutline, Blob, Parallax, Wave } from '../components/Shapes'
import { site } from '../content/site'
import { ease } from '../lib/motion'

const disciplines = [
  { name: 'Art', text: 'Illustration, portraiture and character design — drawing is where every idea starts.' },
  { name: 'Music', text: 'Sound as another canvas: textures, moods and experiments.' },
  { name: 'Technology', text: 'Building for the web, where art becomes something you can use.' },
  { name: 'Storytelling', text: 'Original worlds and characters, told through comics and more.' },
  { name: 'Videography', text: 'Video and motion graphics — stories told in movement, cut and sound.' },
  { name: 'Experimentation', text: 'Trying the unfamiliar on purpose to find what is next.' },
  { name: 'Creative problem-solving', text: 'Using every one of these disciplines to answer a real brief.' },
]

export function About() {
  return (
    <section id="about" data-tone="light" className="relative overflow-x-clip bg-cream text-forest" aria-labelledby="about-title">
      <Wave fill="var(--color-cream)" className="absolute -top-[59px] left-0 sm:-top-[99px]" />
      <Blob className="absolute -right-[12vw] top-[8%] h-[34vw] w-[34vw] bg-earth/15" />
      <div
        aria-hidden="true"
        className="stamp-texture stamp-fade-up top-auto h-[26rem] text-forest"
        style={{ ['--stamp-opacity' as string]: 0.07 }}
      />

      <div className="container-x relative py-24 sm:py-32">
        <SectionLabel index="06" label="About — The Creator" className="text-forest" />

        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:mx-0 lg:max-w-none">
            <Parallax speed={40}>
              <div className="relative">
                <div aria-hidden="true" className="absolute -left-6 -top-6 h-full w-full border border-forest/25" style={{ borderRadius: '9999px 9999px 0 0' }} />
                <ClipIn
                  className="relative aspect-[3/4] overflow-hidden bg-forest"
                  style={{ borderRadius: '9999px 9999px 0 0' }}
                  duration={1.3}
                >
                  <picture>
                    <source
                      type="image/webp"
                      srcSet={site.portrait.srcSet.map((s) => `${s.src} ${s.width}w`).join(', ')}
                      sizes="(min-width: 1024px) 34vw, 90vw"
                    />
                    <img
                      src={site.portrait.fallback}
                      alt={site.portrait.alt}
                      loading="lazy"
                      decoding="async"
                      width={site.portrait.width}
                      height={site.portrait.height}
                      className="h-full w-full scale-[1.35] object-cover object-[50%_42%] grayscale-[15%]"
                    />
                  </picture>
                </ClipIn>
                <div aria-hidden="true" className="anim-breathe absolute -bottom-8 -right-6 h-28 w-28 rounded-full bg-copper sm:h-36 sm:w-36" />
                <p className="absolute -bottom-3 left-4 rotate-[-3deg] rounded-full bg-forest px-4 py-2 text-cream">
                  <span className="serif-i text-lg">Phantom, the creator</span>
                </p>
              </div>
            </Parallax>
          </div>

          {/* Statement */}
          <div className="lg:col-span-7">
            <RevealText
              id="about-title"
              className="display text-[clamp(2.6rem,6.4vw,6rem)]"
              parts={['One', { text: 'creative,', serif: true }, 'many', 'languages.']}
            />
            <FadeIn delay={0.15} className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-forest/80">
              <p>{site.intro}</p>
              <p>
                Phantom Artz is where those practices meet — a studio of one, moving between the sketchbook, the studio
                mic and the code editor, and letting each discipline feed the others.
              </p>
              <p>{site.tools}</p>
              <p>{site.education}</p>
            </FadeIn>

            <FadeIn delay={0.2} className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {site.toolkit.map((group) => (
                <div key={group.label} className="border-t border-forest/15 pt-4">
                  <h3 className="label text-copper-ink">{group.label}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label={group.label}>
                    {group.items.map((item) => (
                      <li key={item} className="rounded-full border border-forest/25 px-3 py-1 text-sm font-semibold text-forest">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </FadeIn>

            <ol className="mt-12 border-t border-forest/15">
              {disciplines.map((d, i) => (
                <motion.li
                  key={d.name}
                  className="group relative grid grid-cols-[3rem_1fr] items-baseline gap-x-4 overflow-hidden border-b border-forest/15 py-5 sm:grid-cols-[3.5rem_14rem_1fr]"
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, ease: ease.expo, delay: i * 0.06 }}
                >
                  <span aria-hidden="true" className="absolute inset-0 -z-0 origin-left scale-x-0 bg-forest transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-x-100" />
                  <span className="relative font-display text-sm font-bold text-copper-ink transition-colors group-hover:text-copper-light">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="relative font-display text-xl font-bold tracking-tight transition-all duration-500 group-hover:translate-x-2 group-hover:text-cream">
                    {d.name}
                  </span>
                  <span className="relative col-start-2 mt-1 text-sm text-forest/70 transition-colors group-hover:text-cream/75 sm:col-start-3 sm:mt-0">
                    {d.text}
                  </span>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <ArchOutline className="pointer-events-none absolute bottom-0 left-[4%] hidden h-64 w-40 lg:block" stroke="var(--color-copper)" />
    </section>
  )
}
